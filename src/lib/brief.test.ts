import { es } from "@/i18n/es";
import { buildMessage, mailtoUrl, whatsappUrl } from "./brief";

describe("buildMessage", () => {
  it("incluye necesidad y plazo", () => {
    expect(buildMessage({ need: "care", timing: "now" }, es.brief)).toBe(
      "Hola Robert. Ya tengo una web y necesito mantenimiento. Me gustaría empezar lo antes posible. ¿Podemos hablar?",
    );
  });

  it("no menciona plazo en ofertas de empleo", () => {
    expect(buildMessage({ need: "job", timing: "now" }, es.brief)).toBe(
      "Hola Robert. Vi tu portfolio y quiero hablarte de una oportunidad de empleo. ¿Podemos hablar?",
    );
  });
});

it("codifica los enlaces", () => {
  expect(mailtoUrl("a@b.co", "Hola & más", "¿Sí?")).toBe("mailto:a@b.co?subject=Hola%20%26%20m%C3%A1s&body=%C2%BFS%C3%AD%3F");
  expect(whatsappUrl("573001234567", "a b")).toBe("https://wa.me/573001234567?text=a%20b");
});
