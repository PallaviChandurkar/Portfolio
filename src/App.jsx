import "./App.css";
import pallavi from "../src/assets/pallavi.jpg"
import { TextAnimate } from "@/components/ui/text-animate"
import { BsFillTelephoneFill } from "react-icons/bs";
import { BsFillEnvelopeFill } from "react-icons/bs";
import { BsLinkedin } from "react-icons/bs";
import { FaGithub } from "react-icons/fa6";
import { CgMediaLive } from "react-icons/cg";

function App() {
  return (
    <>
     <section>
          <div className="mt-16 max-w-3xl mx-auto sm:flex sm:items-center sm:gap-16 sm:justify-center">
              <img className="w-48 h-48 rounded-full mx-auto" src={pallavi} />
              <div>
                   <h1 className="text-xl mt-6 sm:text-3xl"><TextAnimate animation="blurInUp" by="word">Hello, I'm Pallavi Chandurkar</TextAnimate></h1>
                   <p className="text-lg sm:text-xl mt-2">Front-End Developer</p>
                   <div className="flex gap-5 justify-center mt-4">
                      <a href="https://www.linkedin.com/feed/?trk=guest_homepage-basic_nav-header-signin" target="_blank"><div className="text-xl cursor-pointer"><BsLinkedin /></div></a>
                      <a href="https://github.com/PallaviChandurkar?tab=repositories" target="_blank"><div className="text-xl cursor-pointer"><FaGithub /></div></a>
                   </div>
              </div>
          </div>
     </section>
     <section>
      <div className="flex justify-between mt-14">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl">About Me</h1>
            <p className="p-3 text-sm sm:text-lg">I am a Front-End Developer with over one year of professional experience in creating responsive, user-focused web applications using HTML, CSS, JavaScript, React.js.

After working at a startup from 2020 to mid-2021, I took a planned career break to focus on personal growth and continuous learning. During this time, I stayed up to date with modern web technologies and honed my front-end skills.

I am now eager to return to the industry and contribute to a dynamic team, leveraging my technical expertise and passion for building clean, intuitive, and engaging digital experiences.</p>
          </div>
      </div>
     </section>
     <section>
          <div className="mt-10 max-w-3xl mx-auto">
            <h1 className="text-2xl">My Skills</h1>
            <p className="p-3 text-sm sm:text-lg">I specialize in crafting clean, interactive, and responsive web interfaces.  
                Key skills include:<br /></p>
                <p className="text-sm sm:text-lg">Frontend: HTML, CSS, JavaScript, React.js</p>
                <p className="text-sm sm:text-lg">UI/UX: Tailwind CSS, Responsive Design</p>
          </div>
     </section>
     <section>
      <div className="mt-12 max-w-3xl mx-auto">
          <h1 className="text-2xl mb-4">My Projects</h1>
          <div className="flex justify-center flex-wrap gap-3">
          <div>
            <div className="border border-black p-2 w-64 h-32 rounded-lg my-3">
              <h1>VidStream</h1>
              <p className="text-sm my-2">A youtube inspired video streaming platform</p>
              <div className="flex gap-3 justify-center my-2">
                <a href="https://github.com/PallaviChandurkar/VidStream" target="_blank"><p className="text-xl cursor-pointer"><FaGithub /></p></a>
                <a href="https://vid-stream-nine.vercel.app/" target="_blank"><p className="text-xl cursor-pointer"><CgMediaLive /></p></a>
              </div>
            </div>
            <div className="border border-black p-2 w-64 h-32 rounded-lg my-3">
              <h1>Interview_GPT</h1>
              <p className="text-sm my-2">Application where you can do interview preparation using open ai.</p>
              <div className="flex gap-3 justify-center my-2">
                <a href="https://github.com/PallaviChandurkar/Interview_GPT" target="_blank"><p className="text-xl cursor-pointer"><FaGithub /></p></a>
                <a href="https://interview-gpt-3plc.vercel.app/" target="_blank"><p className="text-xl cursor-pointer"><CgMediaLive /></p></a>
              </div>
            </div>
          </div>
          <div>
           <div className="border border-black p-2 w-64 h-32 rounded-lg my-3">
              <h1>Meeting Application</h1>
              <p className="text-sm my-2">React + Firebase meeting scheduler with Shadcn UI.</p>
              <div className="flex gap-3 justify-center my-2">
                <a href="https://github.com/PallaviChandurkar/Meeting-Application" target="_blank"><p className="text-xl cursor-pointer"><FaGithub /></p></a>
                <a href="https://meeting-application-henna.vercel.app/" target="_blank"><p className="text-xl cursor-pointer"><CgMediaLive /></p></a>
              </div>
            </div>
            <div className="border border-black p-2 w-64 h-32 rounded-lg my-3">
              <h1>Streamify</h1>
              <p className="text-sm my-2">A Netflix-inspired movie streaming platform.</p>
              <div className="flex gap-3 justify-center my-2">
                <a href="https://github.com/PallaviChandurkar/Streamify" target="_blank"><p className="text-xl cursor-pointer"><FaGithub /></p></a>
                <a href="https://streamify-eight-phi.vercel.app/" target="_blank"><p className="text-xl cursor-pointer"><CgMediaLive /></p></a>
              </div>
            </div>
          </div>
          </div>
      </div>
     </section>
     <section>
      <div className="my-12 max-w-3xl mx-auto">
        <h1 className="text-2xl mb-4">Get in touch</h1>
        <div className="text-left text-lg">
          <p className="text-sm sm:text-lg">Looking for a software engineering position where I can apply my technical expertise and problem-solving skills to develop impactful, efficient, and meaningful digital solutions.</p>
          <p className="flex gap-3 items-center text-sm sm:text-lg"><BsFillEnvelopeFill />pallavichandurkar09@gmail.com</p>
          <p className="flex gap-3 items-center text-sm sm:text-lg"><BsFillTelephoneFill />+919404269174</p>
        </div>
      </div>
     </section>
    </>
  );
}

export default App;
