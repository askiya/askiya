import fs from "node:fs/promises";
import path from "node:path";

const USER_AGENT = "askiya-profile-generator/1.0";

const computeStreaks = (days) => {
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  let longest = 0;
  let running = 0;
  let activeDays = 0;
  let maxDay = { date: "", count: 0 };

  for (const d of sorted) {
    const count = Number(d.count || 0);
    if (count > 0) {
      activeDays += 1;
      running += 1;
      if (running > longest) longest = running;
      if (count > maxDay.count) maxDay = { date: d.date, count };
    } else {
      running = 0;
    }
  }

  // Current streak: allow today to be 0 if yesterday was active
  let current = 0;
  let idx = sorted.length - 1;
  if (idx >= 0 && Number(sorted[idx].count || 0) === 0) idx -= 1;
  while (idx >= 0 && Number(sorted[idx].count || 0) > 0) {
    current += 1;
    idx -= 1;
  }

  return { longest, current, activeDays, maxDay };
};

const fetchJson = async (url, options = {}) => {
  const res = await fetch(url, {
    ...options,
    headers: {
      "User-Agent": USER_AGENT,
      Accept: "application/vnd.github+json",
      ...(options.headers || {}),
    },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();
};

const fetchGraphQLStats = async (handle, token) => {
  const query = `
    query($login: String!) {
      user(login: $login) {
        followers { totalCount }
        following { totalCount }
        repositories(privacy: PUBLIC, ownerAffiliations: OWNER) { totalCount }
        ownRepos: repositories(privacy: PUBLIC, isFork: false, ownerAffiliations: OWNER, first: 100, orderBy: {field: PUSHED_AT, direction: DESC}) {
          nodes {
            name
            description
            url
            homepageUrl
            stargazerCount
            forkCount
            pushedAt
            updatedAt
            primaryLanguage { name }
            languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
              edges { size node { name } }
            }
          }
        }
        contributionsCollection {
          totalCommitContributions
          restrictedContributionsCount
          totalPullRequestContributions
          totalIssueContributions
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays { date contributionCount }
            }
          }
        }
        contributionYears: contributionsCollection {
          contributionYears
        }
      }
    }
  `;
  const data = await fetchJson("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { login: handle } }),
  });
  if (data.errors?.length) {
    throw new Error(`GraphQL error: ${data.errors[0].message}`);
  }
  const u = data.data.user;
  const days = u.contributionsCollection.contributionCalendar.weeks.flatMap((w) =>
    w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount }))
  );

  // Fetch per-year totals cleanly
  const years = u.contributionYears?.contributionYears || [];
  const yearly = {};
  for (const yr of years.slice(0, 6)) {
    const yq = `
      query($login: String!, $from: DateTime!, $to: DateTime!) {
        user(login: $login) {
          contributionsCollection(from: $from, to: $to) {
            contributionCalendar { totalContributions }
          }
        }
      }
    `;
    try {
      const yrData = await fetchJson("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: yq,
          variables: {
            login: handle,
            from: `${yr}-01-01T00:00:00Z`,
            to: `${yr}-12-31T23:59:59Z`,
          },
        }),
      });
      yearly[String(yr)] =
        yrData.data.user.contributionsCollection.contributionCalendar.totalContributions;
    } catch {
      // keep going if one year fails
    }
  }

  const repos = u.ownRepos.nodes.map((r) => {
    const languages = {};
    for (const edge of r.languages?.edges || []) {
      languages[edge.node.name] = edge.size;
    }
    return {
      name: r.name,
      description: r.description || "",
      url: r.url,
      homepage: r.homepageUrl || "",
      stars: r.stargazerCount || 0,
      forks: r.forkCount || 0,
      language: r.primaryLanguage?.name || "",
      languages,
      pushedAt: r.pushedAt,
      updatedAt: r.updatedAt,
    };
  });

  const langTotals = {};
  let ownStars = 0;
  for (const r of repos) {
    ownStars += r.stars;
    for (const [lang, bytes] of Object.entries(r.languages)) {
      langTotals[lang] = (langTotals[lang] || 0) + bytes;
    }
  }

  const streaks = computeStreaks(days);
  const allTimeContribs = Object.values(yearly).reduce((a, b) => a + Number(b || 0), 0) ||
    u.contributionsCollection.contributionCalendar.totalContributions;

  return {
    source: "graphql",
    handle,
    followers: u.followers.totalCount,
    following: u.following.totalCount,
    publicRepos: u.repositories.totalCount,
    ownRepoCount: repos.length,
    forkRepoCount: Math.max(0, u.repositories.totalCount - repos.length),
    ownStars,
    totalContributionsLastYear: u.contributionsCollection.contributionCalendar.totalContributions,
    totalContributionsAllTime: allTimeContribs,
    restrictedContributions: u.contributionsCollection.restrictedContributionsCount || 0,
    pullRequests: u.contributionsCollection.totalPullRequestContributions || 0,
    issues: u.contributionsCollection.totalIssueContributions || 0,
    streaks,
    yearly,
    languages: langTotals,
    days,
    repos,
  };
};

const fetchPublicRestStats = async (handle) => {
  const user = await fetchJson(`https://api.github.com/users/${handle}`);
  const reposRaw = [];
  for (let page = 1; page <= 3; page += 1) {
    const batch = await fetchJson(
      `https://api.github.com/users/${handle}/repos?per_page=100&page=${page}`
    );
    if (!Array.isArray(batch) || batch.length === 0) break;
    reposRaw.push(...batch);
    if (batch.length < 100) break;
  }

  const ownRaw = reposRaw.filter((r) => !r.fork);
  const repos = [];
  const langTotals = {};
  let ownStars = 0;

  for (const r of ownRaw) {
    let languages = {};
    try {
      languages = await fetchJson(`https://api.github.com/repos/${handle}/${r.name}/languages`);
    } catch {
      languages = r.language ? { [r.language]: 1 } : {};
    }
    for (const [lang, bytes] of Object.entries(languages)) {
      langTotals[lang] = (langTotals[lang] || 0) + bytes;
    }
    ownStars += Number(r.stargazers_count || 0);
    repos.push({
      name: r.name,
      description: r.description || "",
      url: r.html_url,
      homepage: r.homepage || "",
      stars: Number(r.stargazers_count || 0),
      forks: Number(r.forks_count || 0),
      language: r.language || "",
      languages,
      pushedAt: r.pushed_at,
      updatedAt: r.updated_at,
    });
  }

  repos.sort((a, b) => String(b.pushedAt || "").localeCompare(String(a.pushedAt || "")));

  let days = [];
  let yearly = {};
  try {
    const last = await fetchJson(`https://github-contributions-api.jogruber.de/v4/${handle}?y=last`);
    days = (last.contributions || []).map((d) => ({ date: d.date, count: Number(d.count || 0) }));
    const all = await fetchJson(`https://github-contributions-api.jogruber.de/v4/${handle}`);
    yearly = all.total || {};
  } catch {
    // fallback handled by caller if needed
  }

  const streaks = computeStreaks(days);
  const totalLastYear = days.reduce((acc, d) => acc + Number(d.count || 0), 0);
  const allTime = Object.values(yearly).reduce((a, b) => a + Number(b || 0), 0) || totalLastYear;

  return {
    source: "rest+contributions-api",
    handle,
    followers: Number(user.followers || 0),
    following: Number(user.following || 0),
    publicRepos: Number(user.public_repos || reposRaw.length),
    ownRepoCount: repos.length,
    forkRepoCount: Math.max(0, reposRaw.length - repos.length),
    ownStars,
    totalContributionsLastYear: totalLastYear,
    totalContributionsAllTime: allTime,
    restrictedContributions: 0,
    pullRequests: 0,
    issues: 0,
    streaks,
    yearly,
    languages: langTotals,
    days,
    repos,
  };
};

export const loadStats = async ({ dataDir, handle, offline = false, token = "" }) => {
  const statsPath = path.join(dataDir, "stats.json");
  let cached = null;
  try {
    cached = JSON.parse(await fs.readFile(statsPath, "utf8"));
  } catch {
    cached = null;
  }

  if (offline && cached) {
    return cached;
  }

  let fresh = null;
  if (token) {
    try {
      fresh = await fetchGraphQLStats(handle, token);
      console.log(`Fetched live GitHub stats via GraphQL (${fresh.totalContributionsLastYear} contribs last year).`);
    } catch (err) {
      console.warn(`GraphQL fetch failed, falling back to public REST: ${err.message}`);
    }
  }

  if (!fresh && !offline) {
    try {
      fresh = await fetchPublicRestStats(handle);
      console.log(`Fetched live GitHub stats via REST (${fresh.totalContributionsLastYear} contribs last year).`);
    } catch (err) {
      console.warn(`Public REST fetch failed, falling back to cached stats.json: ${err.message}`);
    }
  }

  if (fresh) {
    const merged = {
      ...(cached || {}),
      ...fresh,
      days: fresh.days?.length ? fresh.days : cached?.days || [],
      yearly: Object.keys(fresh.yearly || {}).length ? fresh.yearly : cached?.yearly || {},
    };
    if (!fresh.days?.length && merged.days.length) {
      merged.streaks = computeStreaks(merged.days);
      merged.totalContributionsLastYear = merged.days.reduce((a, d) => a + Number(d.count || 0), 0);
    }
    // Intentionally omit volatile timestamps to prevent noisy daily commits when nothing changed.
    await fs.writeFile(statsPath, `${JSON.stringify(merged, null, 2)}\n`, "utf8");
    return merged;
  }

  if (!cached) {
    throw new Error("No cached stats.json found and live fetch failed.");
  }
  return cached;
};

export { computeStreaks };
