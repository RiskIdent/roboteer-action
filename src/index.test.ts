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
  expect(result.stdout.toString()).toContain(
    "::error::Unable to request a GitHub OIDC token. Make sure you set:%0Apermissions:%0A  ...%0A  id-token: write # required by roboteer-action",
  );
  expect(result.stderr.toString()).toBe("");
});
