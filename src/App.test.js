import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders name, role and projects", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /abd elaziz magdy/i })
  ).toBeInTheDocument();
  expect(screen.getByText(/pizza palace/i)).toBeInTheDocument();
  expect(screen.getByText(/wild oasis/i)).toBeInTheDocument();
  expect(screen.getByText(/zshosha424@gmail\.com/i)).toBeInTheDocument();
});
