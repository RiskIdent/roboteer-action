import {expect, test} from "bun:test";

test.each([
  {url: "", token: "token"},
  {url: "https://example.com", token: ""},
])("missing OIDC request variables suggest id-token permissions", ({url, token}) => {
  const result = Bun.spawnSync([process.execPath, `${import.meta.dir}/index.ts`], {
    env: {
      ...process.env,
      INPUT_URL: "https://example.com",
      "INPUT_SETUP-DOCKER-AUTH": "false",
      "INPUT_SETUP-HELM-AUTH": "false",
      STATE_isPost: "",
      GITHUB_STATE: "",
      ACTIONS_ID_TOKEN_REQUEST_URL: url,
      ACTIONS_ID_TOKEN_REQUEST_TOKEN: token,
    },
  });

  expect(result.exitCode).toBe(1);
  expect(result.stdout.toString()).toContain("Make sure you set permissions: id-token: write");
});
