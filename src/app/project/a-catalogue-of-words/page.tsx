import { Picture } from "../../components/Picture";
import styles from "./page.module.css";

// "a catalogue of words" project page (copied from Builder.io)
export default function CatalogueOfWordsPage() {
  return (
    <main className={styles.page}>
      {/* Header: Box */}
      <div className={styles.header}>
        <div className={styles.columns}>
          <div className={styles.columnsRow}>
            <div className={styles.columnsCol1}>
              {/* ISTD logo links to the ISTD website */}
              <a
                href="https://www.istd.org.uk/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.image}
                aria-label="International Society of Typographic Designers (opens in a new tab)"
              >
                <Picture src="/images/a-catalogue-of-words/01.svg" alt="ISTD logo" aspectRatio={1} />
              </a>
              <div className={styles.text}>
                <div>
                  <p>Awarded ISTD membership (MISTD) in the 2022 Student Assessment Scheme, an industry-recognised qualification in typography.</p>
                </div>
              </div>
            </div>
            <div className={styles.columnsCol2}>
              <div className={styles.box}>
                <div className={styles.box2}>
                  <div className={styles.text2}>
                    <div>
                      <p>A Catalogue of Words</p>
                    </div>
                  </div>
                </div>
                {/* Description: Box */}
                <div className={styles.description}>
                  <div className={styles.text3}>
                    <div>
                      <p>A Catalogue of Words is a short book for young adults about Roget’s Thesaurus. It follows Peter Mark Roget, the man who made lists, through his classification of all knowledge, to the thesaurus in the digital world. The layout borrows from the thesaurus listing itself: long lists in black and grey, with yellow only where a word matters.</p>
                    </div>
                  </div>
                  <div className={styles.box3}>
                    <div className={styles.box4}>
                      <div className={styles.text4}>
                        <div>
                          <p>ISTD Editorial Project</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box5}>
                      <div className={styles.text5}>
                        <div>
                          <p>Massey University </p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box6}>
                      <div className={styles.text6}>
                        <div>
                          <p>Wellington, New Zealand</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box7}>
                      <div className={styles.text7}>
                        <div>
                          <p>2022</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Skills: Box */}
      <div className={styles.skills}>
        <div className={styles.box8}>
          <div className={styles.text8}>
            <p>Research </p>
          </div>
        </div>
        <div className={styles.box9}>
          <div className={styles.text9}>
            <p>Layout</p>
          </div>
        </div>
        <div className={styles.box10}>
          <div className={styles.text10}>
            <p>Editorial Design</p>
          </div>
        </div>
        <div className={styles.box11}>
          <div className={styles.text11}>
            <p>Storytelling</p>
          </div>
        </div>
        <div className={styles.box12}>
          <div className={styles.text12}>
            <p>Pacing</p>
          </div>
        </div>
        <div className={styles.box13}>
          <div className={styles.text13}>
            <p>Information Hierarchy</p>
          </div>
        </div>
        <div className={styles.box14}>
          <div className={styles.text14}>
            <p>Typography</p>
          </div>
        </div>
      </div>
      {/* Content: Box */}
      <div className={styles.content}>
        {/* Brand & Visual Identity: Box */}
        <div className={styles.brandVisualIdentity}>
          {/* Columns */}
          <div className={styles.columns2}>
            <div className={styles.columns2Row}>
              <div className={styles.columns2Col1}>
                {/* Brand & Visual Identity: Box Left */}
                <div className={styles.brandVisualIdentityBoxLeft}>
                  <div className={styles.box15}>
                    <div className={styles.box16} />
                    <div className={styles.text15}>
                      <div>
                        <p>The Finished Book</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.text16}>
                    <div>
                      <p>The brief was to choose a book from "100 Books that Changed the World" and show why it matters. I chose Roget's Thesaurus, number 48 on the list. First published in 1852, it has sold over 40 million copies and is still on every reference shelf. Roget didn't just collect synonyms. He tried to classify all knowledge, so readers start with an idea and search for the word that best expresses it. A Catalogue of Words tells that story for young adults who want a quick, informative read.</p>
                    </div>
                  </div>
                  <div className={styles.box17}>
                    <div className={styles.box18}>
                      <div className={styles.text17}>
                        <div>
                          <p>Research</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box19}>
                      <div className={styles.text18}>
                        <div>
                          <p>Layout</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box20}>
                      <div className={styles.text19}>
                        <div>
                          <p>Editorial Design</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.columns2Col2}>
                {/* Brand & Visual Identity: Box Right */}
                <div className={styles.brandVisualIdentityBoxRight}>
                  {/* Mockups: Box */}
                  <div className={styles.mockups}>
                    <div className={styles.columns3}>
                      <div className={styles.columns3Row}>
                        <div className={styles.columns3Col1}>
                          <div className={styles.box21}>
                            <div className={styles.image2}>
                              <Picture src="/images/a-catalogue-of-words/02.jpg" alt="" aspectRatio={0.667} />
                            </div>
                          </div>
                        </div>
                        <div className={styles.columns3Col2}>
                          <div className={styles.box22}>
                            <div className={styles.image3}>
                              <Picture src="/images/a-catalogue-of-words/03.jpg" alt="" aspectRatio={0.667} />
                            </div>
                            <div className={styles.image4}>
                              <Picture src="/images/a-catalogue-of-words/04.jpg" alt="" aspectRatio={0.667} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={styles.columns4}>
                      <div className={styles.columns4Row}>
                        <div className={styles.columns4Col1}>
                          <div className={styles.image5}>
                            <Picture src="/images/a-catalogue-of-words/05.jpg" alt="" aspectRatio={0.839} />
                          </div>
                        </div>
                        <div className={styles.columns4Col2}>
                          <div className={styles.image6}>
                            <Picture src="/images/a-catalogue-of-words/06.jpg" alt="" aspectRatio={0.839} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={styles.image7}>
                    <Picture src="/images/a-catalogue-of-words/07.jpg" alt="" aspectRatio={0.667} />
                  </div>
                  {/* Typography: Box */}
                  <div className={styles.typography}>
                    <p className={styles.p}></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Brand & Visual Identity: Box */}
        <div className={styles.brandVisualIdentity2}>
          {/* Columns */}
          <div className={styles.columns5}>
            <div className={styles.columns5Row}>
              <div className={styles.columns5Col1}>
                {/* Brand & Visual Identity: Box Left */}
                <div className={styles.brandVisualIdentityBoxLeft2}>
                  <div className={styles.box23}>
                    <div className={styles.box24} />
                    <div className={styles.text20}>
                      <div>
                        <p>Narrative</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.text21}>
                    <div>
                      <p>The story runs in four parts. It begins with Roget, the man who made lists, then moves to his thesaurus and its classification system. From there it follows how the thesaurus changed the world through words, and it ends on National Thesaurus Day. Yellow openers mark each new part, expressive list pages slow the reader down, and black spreads give the quotes room to breathe.</p>
                    </div>
                  </div>
                  <div className={styles.box25}>
                    <div className={styles.box26}>
                      <div className={styles.text22}>
                        <div>
                          <p>Storytelling</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box27}>
                      <div className={styles.text23}>
                        <div>
                          <p>Pacing</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box28}>
                      <div className={styles.text24}>
                        <div>
                          <p>Information Hierarchy</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.columns5Col2}>
                {/* Spreads: Box */}
                <div className={styles.spreads}>
                  {/* Spreads: Grid */}
                  <div className={styles.spreadsGrid} style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", columnGap: "1.25rem", rowGap: "1.25rem" }}>
                    <div className={styles.image8}>
                      <Picture src="/images/a-catalogue-of-words/05.jpg" alt="Section opener: The man who made lists" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image9}>
                      <Picture src="/images/a-catalogue-of-words/08.jpg" alt="Word tree of Peter Mark Roget's life" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image10}>
                      <Picture src="/images/a-catalogue-of-words/09.jpg" alt="Roget's lists" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image11}>
                      <Picture src="/images/a-catalogue-of-words/10.jpg" alt="Section opener: Roget's Thesaurus of English words and phrases" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image12}>
                      <Picture src="/images/a-catalogue-of-words/11.jpg" alt="Writers block" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image13}>
                      <Picture src="/images/a-catalogue-of-words/12.jpg" alt="Bad press" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image14}>
                      <Picture src="/images/a-catalogue-of-words/13.jpg" alt="Title page spread" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image15}>
                      <Picture src="/images/a-catalogue-of-words/14.jpg" alt="Synonyms and antonyms" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image16}>
                      <Picture src="/images/a-catalogue-of-words/15.jpg" alt="His notetaking became an infatuation" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image17}>
                      <Picture src="/images/a-catalogue-of-words/16.jpg" alt="Roget's catalogue of words" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image18}>
                      <Picture src="/images/a-catalogue-of-words/17.jpg" alt="The word thesaurus came from the Greek word for storehouse" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image19}>
                      <Picture src="/images/a-catalogue-of-words/18.jpg" alt="Plan of Classification" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image20}>
                      <Picture src="/images/a-catalogue-of-words/19.jpg" alt="Section opener: Changing the world through words" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image21}>
                      <Picture src="/images/a-catalogue-of-words/20.jpg" alt="Who uses the thesaurus" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image22}>
                      <Picture src="/images/a-catalogue-of-words/21.jpg" alt="Types of thesauri" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image23}>
                      <Picture src="/images/a-catalogue-of-words/06.jpg" alt="WordNet and the Visual Thesaurus" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image24}>
                      <Picture src="/images/a-catalogue-of-words/22.jpg" alt="Thesaurus.com" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image25}>
                      <Picture src="/images/a-catalogue-of-words/23.jpg" alt="Section opener: Celebration of Roget's Thesaurus" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image26}>
                      <Picture src="/images/a-catalogue-of-words/24.jpg" alt="National Thesaurus Day" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image27}>
                      <Picture src="/images/a-catalogue-of-words/25.jpg" alt="Peter Pan and synonyms for thesaurus" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image28}>
                      <Picture src="/images/a-catalogue-of-words/26.jpg" alt="Citations and references" aspectRatio={0.839} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Brand & Visual Identity: Box */}
        <div className={styles.brandVisualIdentity3}>
          {/* Columns */}
          <div className={styles.columns6}>
            <div className={styles.columns6Row}>
              <div className={styles.columns6Col1}>
                {/* Brand & Visual Identity: Box Left */}
                <div className={styles.brandVisualIdentityBoxLeft3}>
                  <div className={styles.box29}>
                    <div className={styles.box30} />
                    <div className={styles.text25}>
                      <div>
                        <p>Specificaions &amp; Strategy</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.text26}>
                    <div>
                      <p>After analysing real thesaurus listings, I built the whole book on a list approach: black and grey text, with a yellow highlight for emphasis. Thesaurus, a digital revival of the metal type used in the first edition, sets the expressive lists. Nunito Sans sets the headings and body. The narrow 140 × 235 mm format suits the long lists. The pages are 75 gsm uncoated stock tinted 4% yellow, thin like a real thesaurus, and the book is saddle-stitched like a catalogue.</p>
                    </div>
                  </div>
                  <div className={styles.box31}>
                    <div className={styles.box32}>
                      <div className={styles.text27}>
                        <div>
                          <p>Typography</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box33}>
                      <div className={styles.text28}>
                        <div>
                          <p>Grid</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box34}>
                      <div className={styles.text29}>
                        <div>
                          <p>Print Specification</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.columns6Col2}>
                {/* Brand & Visual Identity: Box Right */}
                <div className={styles.brandVisualIdentityBoxRight2}>
                  {/* Logo: Box */}
                  <div className={styles.logo}>
                    <div className={styles.image29}>
                      <Picture src="/images/a-catalogue-of-words/27.jpg" alt="" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image30}>
                      <Picture src="/images/a-catalogue-of-words/28.jpg" alt="" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image31}>
                      <Picture src="/images/a-catalogue-of-words/29.jpg" alt="" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image32}>
                      <Picture src="/images/a-catalogue-of-words/30.jpg" alt="" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image33}>
                      <Picture src="/images/a-catalogue-of-words/31.jpg" alt="" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image34}>
                      <Picture src="/images/a-catalogue-of-words/32.jpg" alt="" aspectRatio={0.839} />
                    </div>
                    <div className={styles.image35}>
                      <Picture src="/images/a-catalogue-of-words/33.jpg" alt="" aspectRatio={0.839} />
                    </div>
                  </div>
                  {/* Typography: Box */}
                  <div className={styles.typography2}>
                    <p className={styles.p2}></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Brand & Visual Identity: Box */}
        <div className={styles.brandVisualIdentity4}>
          {/* Columns */}
          <div className={styles.columns7}>
            <div className={styles.columns7Row}>
              <div className={styles.columns7Col1}>
                {/* Brand & Visual Identity: Box Left */}
                <div className={styles.brandVisualIdentityBoxLeft4}>
                  <div className={styles.box35}>
                    <div className={styles.box36} />
                    <div className={styles.text30}>
                      <div>
                        <p>Workbook</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.text31}>
                    <div>
                      <p>The workbook follows the project from start to finish. I compared three books before choosing the thesaurus, then studied Roget's classification and scanned a real thesaurus listing. That scan shaped every design decision after it. I tested crossed-out synonym titles, crossword grids and highlight styles, mapped the narrative on a page plan, and refined the spreads through printed iterations.</p>
                    </div>
                  </div>
                  <div className={styles.box37}>
                    <div className={styles.box38}>
                      <div className={styles.text32}>
                        <div>
                          <p>Process</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box39}>
                      <div className={styles.text33}>
                        <div>
                          <p>Research</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box40}>
                      <div className={styles.text34}>
                        <div>
                          <p>Iteration</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.columns7Col2}>
                {/* Brand & Visual Identity: Box Right */}
                <div className={styles.brandVisualIdentityBoxRight3}>
                  {/* Logo: Box */}
                  <div className={styles.logo2}>
                    <div className={styles.image36}>
                      <Picture src="/images/a-catalogue-of-words/34.jpg" alt="" aspectRatio={0.707} />
                    </div>
                    <div className={styles.image37}>
                      <Picture src="/images/a-catalogue-of-words/35.jpg" alt="" aspectRatio={0.707} />
                    </div>
                    <div className={styles.image38}>
                      <Picture src="/images/a-catalogue-of-words/36.jpg" alt="" aspectRatio={0.707} />
                    </div>
                    <div className={styles.image39}>
                      <Picture src="/images/a-catalogue-of-words/37.jpg" alt="" aspectRatio={0.707} />
                    </div>
                    <div className={styles.image40}>
                      <Picture src="/images/a-catalogue-of-words/38.jpg" alt="" aspectRatio={0.707} />
                    </div>
                    <div className={styles.image41}>
                      <Picture src="/images/a-catalogue-of-words/39.jpg" alt="" aspectRatio={0.707} />
                    </div>
                    <div className={styles.image42}>
                      <Picture src="/images/a-catalogue-of-words/40.jpg" alt="" aspectRatio={0.707} />
                    </div>
                    <div className={styles.image43}>
                      <Picture src="/images/a-catalogue-of-words/41.jpg" alt="" aspectRatio={0.707} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
