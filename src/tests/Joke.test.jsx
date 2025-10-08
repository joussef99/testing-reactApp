import { render, screen, waitFor } from "@testing-library/react"
import JokeFetcher from "../components/Joke/Joke"
import { afterAll, beforeAll, describe, it, expect } from "vitest"
import server from "../mocks/handlers"

describe("JokeFetcher component", () => {
  beforeAll(() => {
    server.listen()
  })

  afterAll(() => {
    server.close()
  })

  it("displays 'loading ...' initially and then shows the joke", async () => {
    render(<JokeFetcher />)

    // Initial loading state
    expect(screen.getByRole("heading")).toHaveTextContent(/loading/i)

    // Wait for joke to appear
    await waitFor(() => {
      expect(screen.getByRole("heading")).toHaveTextContent(/our fake joke/i)
    })
  })
})
