import { defaultGitHubAuth, githubChannel } from "eve/channels/github";

export default githubChannel({
  botName: "kp-auditor",
  onPullRequest: (_ctx, pr) => {
    if (pr.action === "opened" || pr.action === "synchronize") {
      return {
        auth: defaultGitHubAuth(_ctx),
        context: [
          `Security audit requested for PR #${pr.pullRequestNumber} (${pr.action}).`,
          "Review the diff for vulnerabilities before merge to main.",
          "Load the security_audit skill and produce a structured report.",
        ],
      };
    }

    if (pr.action === "closed") {
      const payload = pr.raw as {
        pull_request?: { merged?: boolean; base?: { ref?: string } };
      };
      const merged = payload.pull_request?.merged === true;
      const baseRef = payload.pull_request?.base?.ref;

      if (merged && baseRef === "main") {
        return {
          auth: defaultGitHubAuth(_ctx),
          context: [
            `Post-merge audit on main for PR #${pr.pullRequestNumber}.`,
            `Head SHA: ${pr.headSha ?? "unknown"}.`,
            "Verify no regressions or missed findings from the pre-merge review.",
          ],
        };
      }
    }

    return null;
  },
  onCheckSuite: (_ctx, suite) =>
    suite.action === "completed" &&
    suite.conclusion === "failure" &&
    suite.pullRequests.length > 0
      ? {
          auth: defaultGitHubAuth(_ctx),
          context: [
            `CI failed on PR-linked check suite ${suite.checkSuiteId}.`,
            "Determine if failure indicates a security regression or flaky test.",
          ],
        }
      : null,
});
