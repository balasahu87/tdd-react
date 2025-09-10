import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

// Mock API
jest.mock("./api", () => ({
  addNumbers: jest.fn(),
}));

import { addNumbers } from "./api";

test("renders input form", () => {
  render(<App />);
  expect(screen.getByPlaceholderText(/Enter numbers/)).toBeInTheDocument();
});

test("displays result when API returns success", async () => {
  addNumbers.mockResolvedValue({ result: 6 });

  render(<App />);
  fireEvent.change(screen.getByPlaceholderText(/Enter numbers/), {
    target: { value: "1,5" },
  });
  fireEvent.click(screen.getByText(/Calculate/));

  const result = await screen.findByTestId("result");
  expect(result).toHaveTextContent("✅ Result: 6");
});

test("displays error when API returns error", async () => {
  addNumbers.mockResolvedValue({ error: "negative numbers not allowed -2" });

  render(<App />);
  fireEvent.change(screen.getByPlaceholderText(/Enter numbers/), {
    target: { value: "1,-2" },
  });
  fireEvent.click(screen.getByText(/Calculate/));

  const error = await screen.findByTestId("error");
  expect(error).toHaveTextContent("❌ negative numbers not allowed -2");
});
