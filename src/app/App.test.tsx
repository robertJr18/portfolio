import { act, fireEvent, render, screen } from "@testing-library/react";
import { fullPhone } from "@/lib/request";
import App from "./App";

beforeEach(() => {
  window.scrollTo = vi.fn();
  localStorage.clear();
  sessionStorage.clear();
  window.history.pushState({}, "", "/");
});

it("lleva a la encuesta lo pedido en servicios y arma el resumen", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: "Pedir esto: Quiero dejar el Excel" }));
  expect(window.location.pathname).toBe("/solicitar");
  const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  tap("En Excel o Google Sheets");
  tap("Lo antes posible");
  tap("Enviar solicitud");
  expect(screen.getByText("Escribe tu nombre.")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Tu nombre"), { target: { value: "Ana" } });
  expect(screen.getByText("Escribe un correo válido.")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Correo"), { target: { value: "ana@correo.co" } });
  fireEvent.change(screen.getByLabelText("WhatsApp (opcional)"), { target: { value: "12" } });
  tap("Enviar solicitud");
  expect(screen.getByText("Escribe un número válido o déjalo vacío.")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("WhatsApp (opcional)"), { target: { value: "300 123 4567" } });
  tap("Enviar solicitud");
  expect(screen.getByText("Marca la casilla para poder enviar tu solicitud.")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("checkbox"));
  tap("Enviar solicitud");
  expect(screen.getByRole("heading", { name: "Tu solicitud está lista" })).toBeInTheDocument();
  expect(screen.getByText(/Hoy la lleva en: En Excel o Google Sheets/)).toHaveTextContent(/Tu nombre: Ana.*WhatsApp: \+57 300 123 4567.*Autorizó la política de datos del: 2026/);
});

it("conserva las respuestas al recargar y no deja saltarse preguntas", () => {
  window.history.pushState({}, "", "/solicitar?paso=4");
  const { unmount } = render(<App />);
  const question = () => screen.getByRole("heading", { level: 2 }).textContent;
  expect(question()).toBe("¿Qué necesitas?");
  fireEvent.click(screen.getByRole("button", { name: "Que cuides mi web" }));
  expect(question()).toBe("¿Qué pasa con tu web?");
  unmount();
  render(<App />);
  expect(question()).toBe("¿Qué pasa con tu web?");
});

it("cambia de idioma y lo recuerda", () => {
  const { unmount } = render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Switch to English" }));
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("What do you want to build?");
  expect(document.documentElement.lang).toBe("en");
  unmount();
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("What do you want to build?");
});

it("el portfolio ofrece el CV y no enlaza a los servicios", () => {
  window.history.pushState({}, "", "/portfolio");
  const { container } = render(<App />);
  expect(screen.getAllByRole("link", { name: /Pedir mi CV|Descargar CV/ }).length).toBeGreaterThan(1);
  expect(container.querySelectorAll('a[href="/"], a[href^="/solicitar"], a[href^="/#"]')).toHaveLength(0);
});

it("enciende y suspende el portátil con su botón", () => {
  render(<App />);
  // La tapa y el botón encienden; el botón es el que tiene estado pulsado.
  fireEvent.click(screen.getByRole("button", { name: "Encender el portátil", pressed: false }));
  fireEvent.click(screen.getByRole("button", { name: "Suspender el portátil" }));
  expect(screen.getByRole("button", { name: "Encender el portátil", pressed: false })).toBeInTheDocument();
});

it("el mensaje se arma con las opciones y no se puede escribir en él", () => {
  render(<App />);
  expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("radio", { name: "Cuidar mi web" }));
  expect(screen.getByRole("link", { name: "Enviar por correo" })).toHaveAttribute("href", expect.stringContaining(encodeURIComponent("necesito mantenimiento")));
});

it("al volver de la encuesta deja la portada donde estaba", () => {
  render(<App />);
  Object.defineProperty(window, "scrollY", { value: 1200, configurable: true });
  fireEvent.scroll(window);
  fireEvent.click(screen.getAllByRole("link", { name: "Solicitar un servicio" })[0]);
  expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: "instant" });
  fireEvent.click(screen.getByRole("link", { name: "Volver al inicio" }));
  expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 1200, behavior: "instant" });
});

it("muestra el escritorio, cambia el fondo con las flechas y no repite el aviso", () => {
  vi.useFakeTimers();
  const { container } = render(<App />);
  const power = () => screen.getByRole("button", { name: /Encender|Suspender/, pressed: container.querySelector(".laptop")!.getAttribute("data-on") === "true" });
  fireEvent.click(power());
  act(() => vi.advanceTimersByTime(1500));
  const sky = () => container.querySelector(".desktop-paper rect")!.getAttribute("fill");
  const first = sky();
  fireEvent.keyDown(window, { code: "ArrowRight" });
  expect(sky()).not.toBe(first);
  fireEvent.keyDown(window, { code: "ArrowLeft" });
  expect(sky()).toBe(first);
  fireEvent.click(power());
  expect(container.querySelector(".laptop-hint")).toHaveAttribute("data-hidden", "true");
  vi.useRealTimers();
});

it("el botón deslizante también funciona con un clic", () => {
  vi.useFakeTimers();
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: "Cuéntame tu proyecto" }));
  act(() => vi.advanceTimersByTime(500));
  expect(window.location.pathname).toBe("/solicitar");
  vi.useRealTimers();
});

it("los enlaces a secciones bajan sin cambiar la dirección", () => {
  const scroll = vi.fn();
  Element.prototype.scrollIntoView = scroll;
  render(<App />);
  fireEvent.click(screen.getAllByRole("button", { name: "Sobre mí" })[0]);
  expect(scroll.mock.contexts[0]).toHaveAttribute("id", "about");
  expect(document.activeElement).toHaveAttribute("id", "about");
  expect(window.location.href).toMatch(/\/$/);
});

it.each([
  ["300 123 4567", "CO", "+57 300 123 4567"],
  ["57 300 123 4567", "CO", "+573001234567"],
  ["+34 600 111 222", "CO", "+34 600 111 222"],
  ["55 1234 5678", "MX", "+52 55 1234 5678"],
  ["", "CO", ""],
] as const)("el número %s de %s queda como %s", (whatsapp, country, expected) => {
  expect(fullPhone({ name: "", email: "", details: "", accepted: false, country, whatsapp })).toBe(expected);
});
