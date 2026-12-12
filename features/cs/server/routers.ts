import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { getPage, getPages, getProductPage, getProductPages, getSite } from "@/features/cms/server";
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/constants";
import { createTRPCRouter, publicProcedure } from "@/trpc/init";
import type { Global, Page, ProductPage, ProductPageListItem } from "@/types";

const localeInput = z
  .string()
  .optional()
  .transform((value): Locale => (value && isLocale(value) ? value : DEFAULT_LOCALE));

function notFound(message: string): never {
  throw new TRPCError({ code: "NOT_FOUND", message });
}

export const comingSoonRouter = createTRPCRouter({
  getGlobal: publicProcedure
    .input(z.object({ locale: localeInput }))
    .query(({ input }): Promise<Global> => getSite(input.locale)),

  getPageBySlug: publicProcedure
    .input(z.object({ slug: z.string(), locale: localeInput }))
    .query(async ({ input }): Promise<Page> => {
      return (await getPage(input.slug, input.locale)) ?? notFound(`Page '${input.slug}' not found`);
    }),

  getPages: publicProcedure
    .input(z.object({ locale: localeInput }))
    .query(async ({ input }): Promise<Page[]> => {
      const pages = await getPages(input.locale);
      return pages.length > 0 ? pages : notFound("No pages found");
    }),

  getProductPageBySlug: publicProcedure
    .input(z.object({ slug: z.string(), locale: localeInput }))
    .query(async ({ input }): Promise<ProductPage> => {
      return (
        (await getProductPage(input.slug, input.locale)) ??
        notFound(`Product page '${input.slug}' not found`)
      );
    }),

  getProductPages: publicProcedure
    .input(z.object({ locale: localeInput }))
    .query(({ input }): Promise<ProductPageListItem[]> => getProductPages(input.locale)),
});
