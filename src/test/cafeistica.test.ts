import { describe, expect, it } from "vitest";
import {
  activeCatalog,
  activeCourses,
  catalog,
  catalogCategories,
  companyServices,
  contactMessage,
  courses,
  parseCatalogCategory,
  whatsappUrl,
  WHATSAPP_NUMBER,
} from "@/lib/cafeistica";

describe("Cafeística contact and courses", () => {
  it("uses the single official WhatsApp number", () => {
    expect(WHATSAPP_NUMBER).toBe("5511998772919");
    expect(new URL(whatsappUrl("Olá! Quero café & cursos.")).pathname).toBe("/5511998772919");
  });
  it("encodes the complete submitted form into the WhatsApp message", () => {
    const message = contactMessage({
      name: "Ana",
      city: "São Paulo",
      interest: "Rotulagem",
      message: "Quero revisar café & origem.",
    });
    expect(new URL(whatsappUrl(message)).searchParams.get("text")).toBe(
      "Olá, Cafeística!\nMeu nome é Ana.\nCidade: São Paulo\nInteresse: Rotulagem\n\nQuero revisar café & origem.",
    );
  });
  it("does not display inactive courses", () => {
    const first = courses[0];
    if (!first) throw new Error("Expected initial course");
    expect(
      activeCourses([
        { ...first, active: false },
        { ...first, id: "active", active: true },
      ]).map((course) => course.id),
    ).toEqual(["active"]);
  });
  it("keeps every catalog course in a known category with a price", () => {
    const categories = catalogCategories.map((category) => category.id);
    expect(catalog).toHaveLength(9);
    for (const item of catalog) {
      expect(categories).toContain(item.category);
      expect(item.price).not.toBeNull();
    }
    expect(activeCatalog([{ ...catalog[0]!, active: false }])).toEqual([]);
  });
  it("gives every category button a photo and at least one active course", () => {
    for (const category of catalogCategories) {
      expect(category.photo).toBeTruthy();
      expect(activeCatalog(catalog).some((item) => item.category === category.id)).toBe(true);
    }
  });
  it("gives every company service a gallery of distinct, described photos", () => {
    expect(companyServices.map((service) => service.photos.length)).toEqual([4, 4, 4]);
    for (const { photos } of companyServices) {
      expect(new Set(photos.map((photo) => photo.src)).size).toBe(photos.length);
      expect(photos.every((photo) => photo.alt)).toBe(true);
    }
  });
  it("only opens known categories from the URL", () => {
    expect(parseCatalogCategory("formacao")).toBe("formacao");
    expect(parseCatalogCategory("qualquer")).toBeUndefined();
    expect(parseCatalogCategory(undefined)).toBeUndefined();
  });
});
