import { LinkButton } from "@/components/link-button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#ffffff] px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-[#0099b3]">404</p>
      <h1 className="mt-3 text-3xl font-semibold text-[#062364]">Page not found</h1>
      <p className="mt-2 max-w-md text-[#36516d]">
        The page you requested does not exist or may have been moved.
      </p>
      <LinkButton href="/" className="mt-6 bg-[#0099b3] text-[#ffffff] hover:bg-[#007d96]">
        Return Home
      </LinkButton>
    </div>
  );
}
