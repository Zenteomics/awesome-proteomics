import { describe, expect, it } from "vitest"
import { coAuthor, githubLogin, person } from "../src/lib/history"

describe("githubLogin", () => {
  it("reads the login from GitHub's noreply addresses", () => {
    expect(githubLogin("12345+octo-cat@users.noreply.github.com")).toBe("octo-cat")
    expect(githubLogin("octocat@users.noreply.github.com")).toBe("octocat")
  })

  it("gives nothing for other addresses", () => {
    expect(githubLogin("someone@example.org")).toBeUndefined()
    expect(githubLogin("x@users.noreply.github.com.evil.org")).toBeUndefined()
  })
})

describe("person and coAuthor", () => {
  it("credits people, including ones named like an assistant", () => {
    expect(person("Ada Lovelace", "ada@example.org")).toEqual({ name: "Ada Lovelace" })
    expect(person("Claude Dupont", "claude@lab.example.org")?.name).toBe("Claude Dupont")
    expect(coAuthor("Jules Verne <12+jverne@users.noreply.github.com>")).toEqual({
      name: "Jules Verne",
      login: "jverne",
    })
  })

  it("leaves out AI assistants and bots", () => {
    expect(coAuthor("Claude <noreply@anthropic.com>")).toBeUndefined()
    expect(coAuthor("Copilot <198982749+Copilot@users.noreply.github.com>")).toBeUndefined()
    expect(coAuthor("aider (gpt-4o) <noreply@aider.chat>")).toBeUndefined()
    expect(coAuthor("Cursor Agent <cursoragent@cursor.com>")).toBeUndefined()
    expect(
      coAuthor(
        "gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>",
      ),
    ).toBeUndefined()
    expect(
      person("dependabot[bot]", "49699333+dependabot[bot]@users.noreply.github.com"),
    ).toBeUndefined()
    expect(person("Codex", "codex@example.org")).toBeUndefined()
  })
})
