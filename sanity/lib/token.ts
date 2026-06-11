"server-only"

export const token = process.env.SANITY_API_READ_TOKEN

if (!token) {
    throw new Error("Missing NEXT_PUBLIC_SANITY_STUDIO_TOKEN");
  }
  