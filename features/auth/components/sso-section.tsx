import { Github, Google } from "@/components/icons";

function SsoSection() {
  return (
    <>
      <div className="divider my-6">OR CONTINUE WITH</div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button className="btn btn-outline flex-1 py-2 sm:py-0">
          <Google className="shrink-0 size-5" />
          Google
        </button>

        <button className="btn btn-outline flex-1 py-2 sm:py-0">
          <Github className="shrink-0 h-5 w-5" />
          GitHub
        </button>
      </div>
    </>
  );
}

export default SsoSection;
