import Image from "next/image";
import { FaLaptopCode, FaMicrosoft, FaProjectDiagram } from "react-icons/fa";

export default function About() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center animate-fade-in">
      {/* Image Section */}
      <div className="flex justify-center">
        <div className="w-64 h-64 md:w-80 md:h-80 relative rounded-full overflow-hidden shadow-xl border border-gray-200">
          <Image
            src="/PortFolio.png"
            alt="Monisha Prabhakar"
            fill
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
      </div>

      {/* Text Section */}
      <div className="space-y-6 text-gray-800">
        <h2 className="text-3xl font-bold text-black">About Me</h2>

        <p className="text-lg leading-relaxed">
          Hey! I'm a{" "}
          <strong className="inline-flex items-center gap-2">
            SharePoint Web Developer
            <FaLaptopCode className="text-orange-600 text-3xl drop-shadow-[2px_2px_2px_rgba(0,0,0,0.25)] hover:drop-shadow-[3px_3px_3px_rgba(0,0,0,0.4)] transition-all duration-300 ease-in-out" />
          </strong>{" "}
          passionate about creating sleek, scalable, and high-performing web applications that deliver great user experiences.
        </p>

        <p className="text-lg leading-relaxed">
          During my internship at <strong>Technotym Solutions</strong>, I worked on real-world projects, collaborating with design and backend teams to build responsive, user-friendly interfaces.
        </p>

        <p className="text-lg leading-relaxed">
          I specialize in Microsoft technologies like:
        </p>

        {/* Skills Section */}
        <div className="flex flex-wrap gap-x-6 gap-y-3 pl-2">
          <div className="flex items-center gap-2 text-blue-600 font-semibold">
            <FaMicrosoft className="text-2xl" />
            <span>SharePoint Online</span>
          </div>
          <div className="flex items-center gap-2 text-purple-600 font-semibold">
            <FaProjectDiagram className="text-2xl" />
            <span>Power Apps</span>
          </div>
          <div className="flex items-center gap-2 text-green-600 font-semibold">
            <FaMicrosoft className="text-2xl" />
            <span>Power Automate</span>
          </div>
        </div>

        {/* SharePoint Tech Lines */}
        <p className="text-lg leading-relaxed">
          With <strong>SharePoint Online</strong>, I build modern sites, lists, and libraries to
          streamline collaboration and document management.
        </p>
        <p className="text-lg leading-relaxed">
          Using <strong>Power Apps</strong>, I create low-code business applications with
          customized forms and workflows tailored to organizational needs.
        </p>
        <p className="text-lg leading-relaxed">
          With <strong>Power Automate</strong>, I design automated workflows that connect services,
          reduce manual tasks, and improve efficiency across systems.
        </p>

        <p className="text-lg leading-relaxed">
          I also have knowledge of backend integration and workflow automation to deliver end-to-end digital solutions.
        </p>

        <p className="text-lg leading-relaxed">
          I’m always learning and evolving, and I enjoy transforming ideas into intuitive,
          accessible digital experiences. Whether it's building pixel-perfect UIs or integrating
          workflows, I care deeply about performance and usability.
        </p>
      </div>
    </section>
  );
}
