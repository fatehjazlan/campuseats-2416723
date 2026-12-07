import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import MenuItemCard from "../components/MenuItemCard.jsx";
import { useAuth } from "../hooks/useAuth.js";

vi.mock("../hooks/useAuth.js", () => ({
  useAuth: vi.fn(),
}));

const item = {
  id: "x1",
  name: "Nasi Lemak Ayam",
  description: "Coconut rice",
  price: 7.5,
  category: "Rice",
  available: true,
};

function renderCard(props = {}) {
  return render(
    <MemoryRouter>
      <MenuItemCard
        item={item}
        onAdd={() => {}}
        isFavourite={false}
        onToggleFavourite={() => {}}
        {...props}
      />
    </MemoryRouter>,
  );
}

describe("MenuItemCard", () => {
  it("shows the name and the price with two decimals", () => {
    useAuth.mockReturnValue({ user: null });

    renderCard();

    expect(screen.getByText("Nasi Lemak Ayam")).toBeInTheDocument();
    expect(screen.getByText("RM 7.50")).toBeInTheDocument();
  });

  it("calls onAdd with the item when Add to cart is clicked", async () => {
    useAuth.mockReturnValue({ user: null });

    const onAdd = vi.fn();

    renderCard({ onAdd });

    await userEvent.click(screen.getByRole("button", { name: "Add to cart" }));

    expect(onAdd).toHaveBeenCalledWith(item);
  });

  it("disables the button when the item is sold out", () => {
    useAuth.mockReturnValue({ user: null });

    renderCard({
      item: { ...item, available: false },
    });

    expect(screen.getByRole("button", { name: "Sold out" })).toBeDisabled();
  });
});
