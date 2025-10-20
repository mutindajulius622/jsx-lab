import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import NavBar from "../components/NavBar";

test("renders a nav element", () => {
  render(<NavBar />);
  const nav = screen.getByRole("navigation");
  expect(nav).toBeInTheDocument();
});

test("renders two anchor elements inside nav", () => {
  render(<NavBar />);
  const nav = screen.getByRole("navigation");
  const links = nav.querySelectorAll("a");
  expect(links).toHaveLength(2);
});

test("renders home link with correct attributes", () => {
  render(<NavBar />);
  const homeLink = screen.getByText("Home");
  expect(homeLink).toBeInTheDocument();
  expect(homeLink).toHaveAttribute("href", "#home");
});

test("renders about link with correct attributes", () => {
  render(<NavBar />);
  const aboutLink = screen.getByText("About");
  expect(aboutLink).toBeInTheDocument();
  expect(aboutLink).toHaveAttribute("href", "#about");
});