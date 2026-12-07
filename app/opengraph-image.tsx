import { siteFacts } from "@/content/facts";
import { createOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";

export const alt = `${siteFacts.name} - ${siteFacts.title} | THE QA LAB`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return createOgImage({
    title: siteFacts.name,
    positioning: siteFacts.headline,
  });
}
