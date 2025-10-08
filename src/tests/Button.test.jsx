import { render, screen } from "@testing-library/react"
import Button from "../components/Button/Button"
import { vi } from "vitest"
import userEvent from "@testing-library/user-event"

describe("Button component", () => {
  it("renders correctly with text", () => {
    render(<Button>Click me</Button>)

    const buttonElement = screen.getByRole("button")

    expect(buttonElement).toBeInTheDocument()
    expect(buttonElement).toHaveTextContent("Click me")
  })

  it("calls onClick handler when clicked", async () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Click</Button>)

    const buttonElement = screen.getByRole("button")
    await userEvent.click(buttonElement)

    expect(handleClick).toHaveBeenCalled()
  })
})
