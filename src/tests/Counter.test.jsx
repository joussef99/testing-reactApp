import { render, screen } from "@testing-library/react"
import Counter from "../components/Counter/Counter"
import { beforeEach, expect } from "vitest"
import userEvent from "@testing-library/user-event"

describe("Counter component", () => {
  beforeEach(() => {
    render(<Counter />)
  })

  it("renders with initial state", () => {
    const buttons = screen.getAllByRole("button")
    const heading = screen.getByRole("heading")

    expect(buttons).toHaveLength(3)
    expect(heading).toHaveTextContent("0")
  })

  it("increments count when 'Increment' button is clicked", async () => {
    const incrementButton = screen.getByRole("button", { name: "Increment" })

    await userEvent.click(incrementButton)
    await userEvent.click(incrementButton)
    await userEvent.click(incrementButton)

    const heading = screen.getByRole("heading")
    expect(heading).toHaveTextContent("3")
  })
})
