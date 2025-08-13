import Navbar from "./navbar";
import './home.css';

export default function Home() {
    return (
        <div>
        <header>
            <Navbar/>
        </header>
        <div className="background">
	        <div className="shadow-top"></div>
	        <div className="shadow-bottom"></div>
	        <div className="shadow-left"></div>
        </div>
        <div className="intro">
	        <h1>The Data<br/>Alchemists</h1>
	        <p>The official <strong>Data Science</strong> club of<br/>Manipal Institute of Technology, Manipal</p>
        </div>
        <div id="activity-section" className="activity">
	        <h1>Club Events & Activities</h1>
	        <form id="filters" className="filters">
	            <input type="checkbox" id="all"/>
	            <input type="checkbox" id="2024"/>
	            <input type="checkbox" id="2023"/>
	            <input type="checkbox" id="2022"/>
	        </form>
	        <div id="event_cards" className="container_cards">
	            <a href="#">
		            <div className="card_credit">
		                <div className="status upcoming">UPCOMING</div>
		                <div className="container_image"><img id="bg" src="activity/among-us.jpg" /></div>
		                <h3>Among Us 24</h3>
		                <h4>Interclub Hackathon • Competition</h4>
		                <h4> 8 Aug – 10 Aug, 2024</h4>
		                <h4> Hybrid</h4>
		            </div>
	            </a>
	            <a href="#">
		            <div className="card_credit">
		                <div className="status ongoing">ONGOING</div>
		                <div className="container_image"><img id="bg" src="activity/summer-bootcamp.jpg" /></div>
		                <h3>Summer Bootcamp 24</h3>
		                <h4>Learning Bootcamp • Taskphase</h4>
		                <h4> 19 Jun – 18 Jul, 2024</h4>
		                <h4> Online</h4>
		            </div>
	            </a>
	            <a href="#">
		            <div className="card_credit">
		                <div className="status completed">COMPLETED</div>
		                <div className="container_image"><img id="bg" src="activity/datavista.jpg" /></div>
		                <h3>DataVista 24</h3>
		                <h4>Techweek • Workshops • Hackathon</h4>
		                <h4> 8 Jan – 18 Jan, 2024</h4>
		                <h4> Hybrid</h4>
		            </div>
	            </a>
	            <a href="#">
		            <div className="card_credit">
		                <div className="status completed">COMPLETED</div>
		                <div className="container_image"><img id="bg" src="activity/mit-gpt.jpg" /></div>
		                <h3>MIT-GPT 23</h3>
		                <h4>TechTatva • Workshops • Hackathon</h4>
		                <h4> 16 Oct – 19 Oct, 2024</h4>
		                <h4> TechTatva 2023</h4>
		            </div>
	            </a>
	            <a href="#">
		            <div className="card_credit">
		                <div className="status completed">COMPLETED</div>
		                <div className="container_image"><img id="bg" src="activity/board-transfer.jpg" /></div>
		                <h3>Board Transfer 24</h3>
		                <h4>TDA's first ever Board Transfer</h4>
		                <h4> 8 Sep, 2023</h4>
		                <h4> Sir M V Seminar Hall, AB-2</h4>
		            </div>
	            </a>
	            <a href="#">
		            <div className="card_credit">
		                <div className="status completed">COMPLETED</div>
		                <div className="container_image"><img id="bg" src="activity/storytelling-hackathon.jpg" /></div>
		                <h3>Storytelling Hackathon</h3>
		                <h4>Hackathon • kaggle • Creativity</h4>
		                <h4> 8 Apr – 9 Apr, 2023</h4>
		                <h4> Hybrid</h4>
		            </div>
	            </a>
	            <a href="#">
		            <div className="card_credit">
		                <div className="status completed">COMPLETED</div>
		                <div className="container_image"><img id="bg" src="activity/techweek-2023.jpg" /></div>
		                <h3>Techweek 23</h3>
		                <h4>Techweek • Workshops • Hackathon</h4>
		                <h4> 3 Jan – 13 Jan, 2023</h4>
		                <h4> Hybrid</h4>
		            </div>
	            </a>
	            <a href="#">
		            <div className="card_credit">
		                <div className="container_image"><img id="bg" src="activity/club-induction.jpg" /></div>
		                <h3>Club Induction</h3>
		                <h4>The Alchemy begins...</h4>
		            </div>
	            </a>

	        </div>
        </div>

        <div id="about-section" className="about">
	        <div className="about-tda">
	            <h1>The Data Alchemists</h1>
	            <p>The Data Alchemists is an all-things-data club. We cover the entire spectrum of data science from Data
		            Engineering to Analytics and Visualization to Machine Learning and Deep Learning. With the exponentially
		            growing amount available data, the doors for many new areas in the field of Data Science have opened.
		            Artificial Intelligence and Large Language Models are becoming an inseparable part of our lives.<br/><br/>
				    The aim of the club is to keep up with the pace and growth of the field of data science and provide to
				    the
				    students an opportunity to be a part of this domain. The club serves as a platform to learn new skills,
				    leverage and improve existing skillset via projects and provide a means for collaboration between
				    students
				    with similar interests.</p>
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
	        <div className="board">
	            <h1>Board (2023-24)</h1>
	            <div className="card_credit">
		            <img src="people/aditya-raj.jpeg" />
		            <h3>Aditya Raj</h3>
		            <h4>President</h4>
	            </div>
	            <div className="card_credit">
		            <img src="people/aditya-kasliwal.jpg" />
		            <h3>Aditya Kasliwal</h3>
		            <h4>Vice President</h4>
	            </div>
	            <div className="card_credit">
		            <img src="people/dv-santhosh-kumar.jpg" />
		            <h3>DV Santhosh Kumar</h3>
		            <h4>General Secretary</h4>
	            </div>
	            <div className="card_credit">
		            <img src="people/abhigyan-basak.jpg" />
		            <h3>Abhigyan Basak</h3>
		            <h4>Treasurer<br/>Head of CV & NLP</h4>
	            </div>
	            <div className="card_credit">
		            <img src="people/krish-goyal.jpg" />
		            <h3>Krish Goyal</h3>
		            <h4>Head of<br/>Technology & Management</h4>
	            </div>
	            <div className="card_credit">
		            <img src="people/rakshith-ravishankar.jpg" />
		            <h3>Rakshith Ravishankar</h3>
		            <h4>Head of<br/>DAVE & AI/ML</h4>
	            </div>
	            <div className="card_credit">
		            <img src="people/moksha-d-kothari.jpg" />
		            <h3>Moksha D Kothari</h3>
		            <h4>Head of<br/>Coding & Development</h4>
	            </div>
	            <div className="card_credit">
		            <img src="people/kartabya-krishna.jpg" />
		            <h3>Kartabya Krishna</h3>
		            <h4>Head of<br/>Social Media & Graphic Design</h4>
	            </div>
	        </div>
	        <div className="mancomm">
	            <h1>Management Committee (2023-24)</h1>
	            <div className="mancomm-table">
		            <table>
                        <tbody>
		                    <tr>
			                    <td>ADITYA DWARKANI</td>
			                    <td>ADITYA MANOJ</td>
			                    <td>AKANSHA</td>
			                    <td>AKHIL</td>
		                    </tr>
		                    <tr>
			                    <td>AMIT ANAND</td>
			                    <td>AMRUNI MIRIYALA</td>
			                    <td>ANANTHULA SRINIVYA</td>
			                    <td>ANIRUDH BAJAJ</td>
		                    </tr>
		                    <tr>
			                    <td>ANAY PUJARI</td>
			                    <td>ARAV CHADDA</td>
			                    <td>ARUSHI DARBARI</td>
			                    <td>ASHISH KUMAR</td>
		                    </tr>
		                    <tr>
			                    <td>ARYAN GUPTA</td>
			                    <td>AYUSHI VAGHASIYA</td>
			                    <td>AYUSHMITA</td>
			                    <td>CHAKRAPANI REDDY</td>
		                    </tr>
		                    <tr>
			                    <td>DARSH THIYAGARJAN</td>
			                    <td>DEBANGSHI KUNDU</td>
			                    <td>DEV AGRAWAL</td>
			                    <td>DEVESH AHUJA</td>
		                    </tr>
		                    <tr>
			                    <td>DHRUV CHATURVEDI</td>
			                    <td>DEVANSH DESAI</td>
			                    <td>DHRUV SHANDILYA</td>
			                    <td>KEERTHAN C</td>
		                    </tr>
		                    <tr>
			                    <td>KSHITIJ ATUL SAHANI</td>
			                    <td>MANDAR CHAUDHARI</td>
			                    <td>MANGALAM</td>
			                    <td>MEGHASHYAM SHENOY</td>
		                    </tr>
		                    <tr>
			                    <td>MUHAMMAD ZAID</td>
			                    <td>NEHA NAIR</td>
			                    <td>NISHANT A ISLOOR</td>
			                    <td>PALAK AGRAWAL</td>
		                    </tr>
		                    <tr>
			                    <td>PIYUSH RANGDAL</td>
			                    <td>SAGNIK SENGUPTA</td>
			                    <td>SHOBHIT BANSAL</td>
			                    <td>SHRAVANI</td>
		                    </tr>
		                    <tr>
			                    <td>SHREYA T</td>
			                    <td>STUTI SHARMA</td>
			                    <td>SYADHA DEY</td>
			                    <td>TALARI SHREYA</td>
		                    </tr>
		                    <tr>
			                    <td>TEJESWAR POKURI</td>
			                    <td>UJWAS SHARMA</td>
			                    <td>UMA JOSHI</td>
			                    <td>VANCHA MANEESH</td>
		                    </tr>
		                    <tr>
			                    <td>VINAYAK KOTHARI</td>
		                    </tr>
                        </tbody>
		            </table>
	            </div>
	        </div>
	        <div className="mancomm">
	            <h1>Working Committee (2023-24)</h1>
	            <div className="mancomm-table">
		            <table>
                        <tbody>
		                    <tr>
			                    <td>A S ARAVINTHAKSHAN</td>
			                    <td>AARNAV PUPNEJA</td>
			                    <td>ABHINAV CHAUHAN</td>
			                    <td>ADITYA NIGAM</td>
		                    </tr>
		                    <tr>
			                    <td>ADYA YADAV</td>
			                    <td>AGRIM AGRAWAL</td>
			                    <td>AJITH BALAKRISHNAN</td>
			                    <td>AKSHAT SINGH (250)</td>
		                    </tr>
		                    <tr>
			                    <td>AKSHAT SINGH (011)</td>
			                    <td>AKSHDEEP SINGH</td>
			                    <td>ANIRUDH ANAND</td>
			                    <td>ANNE GEORGE</td>
		                    </tr>
		                    <tr>
			                    <td>ARNAV DEVDUTT NAYAK</td>
			                    <td>ARNAV SAHU</td>
			                    <td>ARNAV TIWARI</td>
			                    <td>ARNAV VIJAYWARGIYA</td>
		                    </tr>
		                    <tr>
			                    <td>ARYAN SONI</td>
			                    <td>ASHIKA MITTAL</td>
			                    <td>ASHRIT REDDY</td>
			                    <td>AVISHI BANSAL</td>
		                    </tr>
		                    <tr>
			                    <td>AYUSH MISHRA</td>
			                    <td>BHAVYA KHANDELWAL</td>
			                    <td>BHAVYA MITTAL</td>
			                    <td>BHOLA NATH YADAV</td>
		                    </tr>
		                    <tr>
			                    <td>CHRISTA MARY JACOB</td>
			                    <td>DHRITI REDDY</td>
			                    <td>DHRUVEEL KAMALBHAI SHAH</td>
			                    <td>GAURAV VENIGALLA</td>
		                    </tr>
		                    <tr>
			                    <td>GAURI SANJEEV AMRUTKAR</td>
			                    <td>GITAANSH HARISH BHURADIA</td>
			                    <td>HANSIKA ABHIRAJ</td>
			                    <td>HARKARAN SINGH ANAND</td>
		                    </tr>
		                    <tr>
			                    <td>HARSHIT ANAND</td>
			                    <td>ISHAN SURYAWANSHI</td>
			                    <td>JANAK SHAH</td>
			                    <td>K VARUN</td>
		                    </tr>
		                    <tr>
			                    <td>KARMAKAR DEBARUN SATYAJIT</td>
			                    <td>KARTIKEYA JHALANI</td>
			                    <td>KASHISH GOYAL</td>
			                    <td>KAUSTAV DAGA</td>
		                    </tr>
		                    <tr>
			                    <td>KEWAL THACKER</td>
			                    <td>KHUSH KEYUSH PATEL</td>
			                    <td>KRISH OBEROI</td>
			                    <td>KRISHNA AGARWAL</td>
		                    </tr>
		                    <tr>
			                    <td>KUSHAL BHAGWAN BAYASKAR</td>
			                    <td>LAKSHIT VERMA</td>
			                    <td>LAKSHMI HOLLA T</td>
			                    <td>LOHITH MAHESH</td>
		                    </tr>
		                    <tr>
			                    <td>M SARAYU</td>
			                    <td>MANSHITA AGARWAL</td>
			                    <td>MAYUR R DAS</td>
			                    <td>NISHANT BHANDARI</td>
		                    </tr>
		                    <tr>
			                    <td>NISHANT DAHINYA</td>
			                    <td>MOHAK TRIPATHI</td>
			                    <td>MUSKAN TOSHNIWAL</td>
			                    <td>NEHA SATHISHA BANJAN</td>
		                    </tr>
		                    <tr>
			                    <td>NEHAL VERMA</td>
			                    <td>OM KUMAR</td>
			                    <td>P PRANATHI</td>
			                    <td>PARAG GUPTA</td>
		                    </tr>
		                    <tr>
			                    <td>PARTH GUPTA</td>
			                    <td>PARTH SINGHANI</td>
			                    <td>PARV BHARGAVA</td>
			                    <td>PIYANSU BAGARIA</td>
		                    </tr>
		                    <tr>
			                    <td>PIYUSH VERMA</td>
			                    <td>POORVI KANODIA</td>
			                    <td>PRAJWAL K AMIN</td>
			                    <td>PRANAV KASLIWAL</td>
		                    </tr>
		                    <tr>
			                    <td>PRANAV PRABHU</td>
			                    <td>PRATIK RANJAN</td>
			                    <td>PRAYAS GUPTA</td>
			                    <td>PUJA RAKSHIT</td>
		                    </tr>
		                    <tr>
			                    <td>PULKIT KUMAR</td>
			                    <td>PURAV GOYAL</td>
			                    <td>RAJAT GOYAL</td>
			                    <td>RHEA SINHA</td>
		                    </tr>
		                    <tr>
			                    <td>RICHA GANESH SHANBHAG</td>
			                    <td>RIDDHIKA RUNGTA</td>
			                    <td>RIDDHIMA ROY</td>
			                    <td>RIJUL DUTTA</td>
		                    </tr>
		                    <tr>
			                    <td>RIFA SAYEED</td>
			                    <td>RIJUL KAUSHIK</td>
			                    <td>RINKI RAGINI KAUSHIK</td>
			                    <td>RIYA GANESH SHANBAGH</td>
		                    </tr>
		                    <tr>
			                    <td>SADAF MOSHIN ZAFAR</td>
			                    <td>SANIDHYA MISHRA</td>
			                    <td>SANSKAR MANOJ KUMAR JHAWAR</td>
			                    <td>SARVESH KUMAR</td>
		                    </tr>
		                    <tr>
			                    <td>PRANAV PRABHI</td>
			                    <td>SERINA SAKHARE</td>
			                    <td>SHAARAV DUA</td>
			                    <td>SHARMISHTHA MISHRA</td>
		                    </tr>
		                    <tr>
			                    <td>SHIVANI DUSHYANTH</td>
			                    <td>SHREYANS SINGHI</td>
			                    <td>SIDDHAN BARANWAL</td>
			                    <td>SIDDHANT RAKESH CHUTKE</td>
		                    </tr>
		                    <tr>
			                    <td>SIDDHARTH SIVAKUMAR</td>
			                    <td>SIDDHARTH SUBRAMANIAN</td>
			                    <td>SOHAM KHEDULKAR</td>
			                    <td>SOHAN ARAVIND SANIL</td>
		                    </tr>
		                    <tr>
			                    <td>SRILEKHA TALLURI</td>
			                    <td>TANMAY PARIHAR</td>
			                    <td>UPASHANA NAVNITH BHOJAKE</td>
			                    <td>URJA SRIVASTAVA</td>
		                    </tr>
		                    <tr>
			                    <td>YASHVARDHAN GUPTA</td>
			                    <td>YASHVI VITESH BHIMANI</td>
		                    </tr>
                        </tbody>
		            </table>
	            </div>
	        </div>
        </div>

        </div>
    );
}
