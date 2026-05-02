import myPhoto from './assets/myphoto.jpeg'
import { FaLinkedin, FaInstagram } from "react-icons/fa";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-blue-900 via-black to-purple-900">

      <figure className="md:flex bg-white/10 backdrop-blur-xl rounded-2xl p-8 md:p-0 shadow-2xl max-w-xl hover:scale-105 transition duration-300 border border-white/20">

        {/* Image */}
        <img
          className="w-28 h-28 md:w-52 md:h-auto rounded-full md:rounded-none mx-auto object-cover border-4 border-white shadow-lg"
          src={myPhoto}
          alt="Vinay"
        />

        {/* Content */}
        <div className="pt-6 md:p-8 text-center md:text-left space-y-4">

          {/* Quote */}
          <blockquote>
            <p className="text-base md:text-lg font-medium text-white leading-relaxed">
              “This is my first Tailwind UI project 🚀. Im learning to build modern,
              responsive interfaces and improving every day.”
            </p>
          </blockquote>

          {/* Name + Role */}
          <figcaption className="font-medium">
            <div className="text-sky-400 text-xl font-semibold">
              Vinay
            </div>
            <div className="text-gray-300 text-sm">
              Frontend Developer (Learning)
            </div>
          </figcaption>

          {/* Button */}
          <button className="mt-4 bg-linear-to-r from-blue-500 to-purple-600 text-white px-5 py-2 rounded-lg hover:scale-105 hover:shadow-lg transition duration-300">
            Contact Me
          </button>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-start gap-5 mt-3 text-2xl">

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/vinayy18"
              target="_blank"
              rel="noopener noreferrer"
              title="Visit LinkedIn"
              className="text-blue-500 hover:scale-125 hover:text-blue-400 transition duration-300"
            >
              <FaLinkedin />
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/vinayy.18/"
              target="_blank"
              rel="noopener noreferrer"
              title="Visit Instagram"
              className="text-pink-500 hover:scale-125 hover:text-pink-400 transition duration-300"
            >
              <FaInstagram />
            </a>

          </div>

        </div>

      </figure>

    </div>
  )
}

export default App