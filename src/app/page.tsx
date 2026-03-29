import Navbar from "./navbar";
import "./home.css";
import Image from "next/image";
export default function Home() {
    return (
        <div>
            <header>
                <Navbar />
            </header>

            <div className="background">
                <div className="shadow-top"></div>
                <div className="shadow-bottom"></div>
                <div className="shadow-left"></div>
            </div>

            <div className="intro">
                <h1>The Data<br />Alchemists</h1>
                <p>
                    The official <strong>Data Science</strong> club of
                    <br />
                    Manipal Institute of Technology, Manipal
                </p>
            </div>

            <a id="activity" />

            <div id="activity-section" className="activity">
                <h1>Club Events & Activities</h1>
                {/* <form id="filters" className="filters">
            <input type="checkbox" id="all" />
            <input type="checkbox" id="2024" />
            <input type="checkbox" id="2023" />
            <input type="checkbox" id="2022" />
            </form> */}

                <div id="event_cards" className="container_cards">
                    <a href="#">
                        <div className="card_credit">
                            <div className="status upcoming">UPCOMING</div>
                            <div className="container_image">
                                <img id="bg" src="activity/among-us.jpg" />
                            </div>
                            <h3>Among Us 24</h3>
                            <h4>Interclub Hackathon • Competition</h4>
                            <h4>8 Aug – 10 Aug, 2024</h4>
                            <h4>Hybrid</h4>
                        </div>
                    </a>

                    <a href="#">
                        <div className="card_credit">
                            <div className="status ongoing">ONGOING</div>
                            <div className="container_image">
                                <img id="bg" src="activity/summer-bootcamp.jpg" />
                            </div>
                            <h3>Summer Bootcamp 24</h3>
                            <h4>Learning Bootcamp • Taskphase</h4>
                            <h4>19 Jun – 18 Jul, 2024</h4>
                            <h4>Online</h4>
                        </div>
                    </a>

                    <a href="#">
                        <div className="card_credit">
                            <div className="status completed">COMPLETED</div>
                            <div className="container_image">
                                <img id="bg" src="activity/datavista.jpg" />
                            </div>
                            <h3>DataVista 24</h3>
                            <h4>Techweek • Workshops • Hackathon</h4>
                            <h4>8 Jan – 18 Jan, 2024</h4>
                            <h4>Hybrid</h4>
                        </div>
                    </a>

                    <a href="#">
                        <div className="card_credit">
                            <div className="status completed">COMPLETED</div>
                            <div className="container_image">
                                <img id="bg" src="activity/mit-gpt.jpg" />
                            </div>
                            <h3>MIT-GPT 23</h3>
                            <h4>TechTatva • Workshops • Hackathon</h4>
                            <h4>16 Oct – 19 Oct, 2024</h4>
                            <h4>TechTatva 2023</h4>
                        </div>
                    </a>

                    <a href="#">
                        <div className="card_credit">
                            <div className="status completed">COMPLETED</div>
                            <div className="container_image">
                                <img id="bg" src="activity/board-transfer.jpg" />
                            </div>
                            <h3>Board Transfer 24</h3>
                            <h4>TDA's first ever Board Transfer</h4>
                            <h4>8 Sep, 2023</h4>
                            <h4>Sir M V Seminar Hall, AB-2</h4>
                        </div>
                    </a>

                    <a href="#">
                        <div className="card_credit">
                            <div className="status completed">COMPLETED</div>
                            <div className="container_image">
                                <img id="bg" src="activity/storytelling-hackathon.jpg" />
                            </div>
                            <h3>Storytelling Hackathon</h3>
                            <h4>Hackathon • Kaggle • Creativity</h4>
                            <h4>8 Apr – 9 Apr, 2023</h4>
                            <h4>Hybrid</h4>
                        </div>
                    </a>

                    <a href="#">
                        <div className="card_credit">
                            <div className="status completed">COMPLETED</div>
                            <div className="container_image">
                                <img id="bg" src="activity/techweek-2023.jpg" />
                            </div>
                            <h3>Techweek 23</h3>
                            <h4>Techweek • Workshops • Hackathon</h4>
                            <h4>3 Jan – 13 Jan, 2023</h4>
                            <h4>Hybrid</h4>
                        </div>
                    </a>

                    <a href="#">
                        <div className="card_credit">
                            <div className="container_image">
                                <img id="bg" src="activity/club-induction.jpg" />
                            </div>
                            <h3>Club Induction</h3>
                            <h4>The Alchemy begins...</h4>
                        </div>
                    </a>
                </div>
            </div>

            <a id="about" />

            <div id="about-section" className="about">
                <div className="about-tda">
                    <h1>The Data Alchemists</h1>
                    <p>
                        The Data Alchemists is an all-things-data club. We cover the entire spectrum of data science
                        from Data Engineering to Analytics and Visualization to Machine Learning and Deep Learning. With
                        the exponentially growing amount available data, the doors for many new areas in the field of
                        Data Science have opened. Artificial Intelligence and Large Language Models are becoming an
                        inseparable part of our lives.
                        <br />
                        <br />
                        The aim of the club is to keep up with the pace and growth of the field of data science and
                        provide to the students an opportunity to be a part of this domain. The club serves as a platform
                        to learn new skills, leverage and improve existing skillset via projects and provide a means for
                        collaboration between students with similar interests.
                    </p>
                </div>

                <div className="advisory-board">
                    <h1>Advisory Board (2023-24)</h1>
                    <div className="advisory-container">
                        <div className="card_credit">
                            <img src="people/ppk-mit.jpg" />
                            <h3>Dr. Poornima P Kundapur</h3>
                            <h4>Associate Director (SWO)</h4>
                        </div>
                        <div className="card_credit">
                            <img src="people/rrr-mit.jpg" />
                            <h3>Dr. Rohini R Rao</h3>
                            <h4>Faculty Advisor</h4>
                        </div>
                        <div className="card_credit">
                            <img src="people/khushee-kapoor.jpg" />
                            <h3>Khushee Kapoor</h3>
                            <h4>Co-Founder and former President</h4>
                        </div>
                    </div>
                </div>
            </div>

            <a id="domains" />

            <div className="domain" id="domain-section">
                <h1>Our Domains</h1>
                <p>
                    The Data Alchemists, the official Data Science club of MIT Manipal, is a dynamic hub for students
                    passionate about data science and AI. We host workshops, seminars, and hands-on projects that allow
                    members to delve into diverse aspects of data analysis, web development, machine learning, and
                    artificial intelligence.
                    <br />
                    <br />
                    Through these activities, the club fosters a vibrant community where aspiring data scientists can
                    exchange ideas, enhance their skills, and stay abreast of the latest trends in the ever-evolving
                    field of data science.
                    <br />
                    <br />
                    Let’s take a quick look over what all our departments are about:
                </p>

                <div className="domain-container">
                    <a href="#">
                        <div className="card_domain">
                            <div>
                                <img src="png/aiml.png" />
                                <h3>
                                    Artificial Intelligence &
                                    <br />
                                    Machine Learning (AIML)
                                </h3>
                            </div>
                        </div>
                    </a>
                    <a href="#">
                        <div className="card_domain">
                            <div>
                                <img src="png/dave.png" />
                                <h3>
                                    Data Analytics, Visualization
                                    <br /> & Engineering (DAVE)
                                </h3>
                            </div>
                        </div>
                    </a>
                    <a href="#">
                        <div className="card_domain">
                            <div>
                                <img src="png/cv.png" />
                                <h3>
                                    Computer Vision
                                    <br />(CV)
                                </h3>
                            </div>
                        </div>
                    </a>
                    <a href="#">
                        <div className="card_domain">
                            <div>
                                <img src="png/nlp.png" />
                                <h3>
                                    Natural Language Processing
                                    <br />(NLP)
                                </h3>
                            </div>
                        </div>
                    </a>
                    <a href="#">
                        <div className="card_domain">
                            <div>
                                <img src="png/cnd.png" />
                                <h3>
                                    Coding & Development
                                    <br />(CnD)
                                </h3>
                            </div>
                        </div>
                    </a>
                    <a href="#">
                        <div className="card_domain">
                            <div>
                                <img src="png/smgd.png" />
                                <h3>
                                    Social Media &
                                    <br /> Graphic Design (SMGD)
                                </h3>
                            </div>
                        </div>
                    </a>
                </div>
            </div>

            <a id="contact" />

            <div id="contact-section" className="contact-container">
                <div className="contact">
                    <h3>Contact Us</h3>
                    <h4>Email:</h4>
                    <a href="#">
                        <u>tda.mit@manipal.edu</u>
                    </a>
                    <h4>Address:</h4>
                    <p>
                        Innovation Centre (AB-4), Manipal Institute of Technology
                        <br />
                        Eshwar Nagar, Manipal
                        <br />
                        Karnataka, India (PIN: 576104)
                    </p>
                    <h4>Phone:</h4>
                    <p>
                        +91 7050 804020 : Aditya Raj (President)
                        <br />
                        +91 7906 847088 : Krish Goyal (Head of Technology & Management)
                    </p>

                    <form>
                        <h4>Full Name:</h4>
                        <input type="text" />
                        <h4>Phone Number:</h4>
                        <input type="text" />
                        <h4>Message:</h4>
                        <textarea rows={4}></textarea>
                        <button type="submit">
                            <i suppressHydrationWarning className="fa-solid fa-paper-plane"></i>
                        </button>
                    </form>
                </div>
            </div>

            <footer>
                <h2>
                    Made with ❤️ by{" "}
                    <a href="credits.html">
                        <u>Team TDA</u>
                    </a>
                </h2>
                <h3>Copyright © 2024, The Data Alchemists. All Rights Reserved.</h3>
                <div className="redirect">
                    <a href="https://www.instagram.com/tda.manipal">
                        <i suppressHydrationWarning className="fa-brands fa-instagram"></i>
                    </a>
                    <a href="https://github.com/TheDataAlchemists">
                        <i suppressHydrationWarning className="fa-brands fa-github"></i>
                    </a>
                    <a href="https://www.linkedin.com/company/the-data-alchemists/posts/?feedView=all">
                        <i suppressHydrationWarning className="fa-brands fa-linkedin"></i>
                    </a>
                    <a href="https://medium.com/@thedataalchemists.manipal">
                        <i suppressHydrationWarning className="fa-brands fa-medium"></i>
                    </a>
                    <a href="https://www.kaggle.com/thedataalchemists">
                        <i suppressHydrationWarning className="fa-brands fa-kaggle"></i>
                    </a>

                    <div className="logos-footer">
                        <Image height={50} width={50} src="/png/logo-white.png" alt="TDA Logo" />
                        <div className="separator"></div>
                        <Image height={50} width={50} src="/png/manipal-logo.png" alt="Manipal Logo" />
                    </div>
                </div>
            </footer>
        </div>
    );
}
