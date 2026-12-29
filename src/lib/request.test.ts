import { es } from "@/i18n/es";
import { buildSummary, isEmail, isPhone, mailRequest, saveRequest } from "./request";

const contact = { name: " Ana ", email: "ana@correo.co", whatsapp: "", details: "" };
const answers = { need: ["web"], web: ["social"], care: ["broken"] };

it("reconoce correos y teléfonos", () => {
  expect(isEmail("ana@correo.co")).toBe(true);
  expect(["", "ana", "ana@"].some(isEmail)).toBe(false);
  expect(isPhone("+57 300 123 4567")).toBe(true);
  expect(["123", "ana", "-------"].some(isPhone)).toBe(false);
});

it("resume solo lo respondido", () => {
  expect(buildSummary(answers, contact, es.request)).toBe(
    "Necesita: Una página web\nHoy tiene: Solo por redes sociales\nTu nombre: Ana\nCorreo: ana@correo.co",
  );
});

it("guarda solo el camino recorrido y avisa si algo falla", async () => {
  const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 201 }));
  await saveRequest(answers, contact, "es");
  expect(JSON.parse(fetchMock.mock.calls[0][1]!.body as string)).toEqual({
    name: "Ana", email: "ana@correo.co", whatsapp: null, details: null, lang: "es",
    answers: { need: ["web"], web: ["social"], timing: [] },
  });
  fetchMock.mockResolvedValue(new Response("{}", { status: 500 }));
  await expect(saveRequest(answers, contact, "es")).rejects.toThrow();
  await expect(mailRequest("clave", "Asunto", "Texto", contact)).rejects.toThrow();
  fetchMock.mockRestore();
});
