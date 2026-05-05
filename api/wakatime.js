// @ts-check
// Endpoint disabled to mitigate the SSRF described in
// anuraghazra/github-readme-stats#4859 (PR #4860 not yet merged upstream).

// @ts-ignore
export default async (_req, res) => {
  res.statusCode = 410;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end("Endpoint disabled by operator");
};
