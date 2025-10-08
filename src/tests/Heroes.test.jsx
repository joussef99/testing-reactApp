import { render, screen } from "@testing-library/react"
import { expect } from "vitest"
import Heroes from "../components/Heroes/Heroes"

describe("Heroes component", () => {
  it("renders correctly when no heroes are provided", () => {
    render(<Heroes />)

    expect(screen.getByText(/no heroes/i)).toBeInTheDocument()
  })

  it("renders a list of heroes when provided", () => {
    const heroesMock = [
      { id: 100, name: "Super Man", strength: 10 },
      { id: 110, name: "Bat Man", strength: 20 },
    ]

    render(<Heroes heroes={heroesMock} />)

    expect(screen.queryByText(/no heroes/i)).not.toBeInTheDocument()
    expect(screen.getByRole("list")).toBeInTheDocument()

    const listItems = screen.getAllByRole("listitem")
    expect(listItems).toHaveLength(2)
    expect(listItems[0]).toHaveTextContent(heroesMock[0].name)
    expect(listItems[1]).toHaveTextContent(heroesMock[1].name)
  })
})
