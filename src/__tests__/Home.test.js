import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { name, city } from "../data/data";
import Home from "../components/Home";

test("renders a div with id 'home'", () => {
  render(<Home />);
  const homeDiv = document.getElementById("home");
  expect(homeDiv).toBeInTheDocument();
});

test("renders an h1 with the correct text", () => {
  render(<Home />);
  const expectedText = `${name} is a Web Developer from ${city}`;
  const h1 = screen.getByText(expectedText);
  expect(h1).toBeInTheDocument();
  expect(h1.tagName).toBe("H1");
});

test("h1 has inline style with color 'firebrick'", () => {
  render(<Home />);
  const expectedText = `${name} is a Web Developer from ${city}`;
  const h1 = screen.getByText(expectedText);
  expect(h1).toHaveStyle({ color: "firebrick" });
});