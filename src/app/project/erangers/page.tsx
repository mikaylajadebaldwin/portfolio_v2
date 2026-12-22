import { Picture } from "../../components/Picture";
import styles from "./page.module.css";
import { CardBrowser } from "./CardBrowser";

// "erangers" project page (copied from Builder.io)
export default function ErangersPage() {
  return (
    <main className={styles.page}>
      {/* Header: Box */}
      <div className={styles.header}>
        <div className={styles.columns}>
          <div className={styles.columnsRow}>
            <div className={styles.columnsCol1}>
              <div className={styles.image}>
                <Picture src="/images/erangers/01.png" alt="" aspectRatio={0.603} />
              </div>
            </div>
            <div className={styles.columnsCol2}>
              <div className={styles.box}>
                <div className={styles.box2}>
                  <div className={styles.text}>
                    <div>
                      <p>Environmental Rangers (eRangers)</p>
                    </div>
                  </div>
                </div>
                {/* Description: Box */}
                <div className={styles.description}>
                  <div className={styles.text2}>
                    <div>
                      <p>eRangers is a card game that teaches kids about New Zealand's freshwater species and how to protect them. Players use environmental DNA to discover species, build their own ecosystem and defend it from the risks they meet. I designed everything, from the gameplay and illustrations to the packaging and rules. It's now sold and given to schools as an educational resource.</p>
                    </div>
                  </div>
                  <div className={styles.box3}>
                    <div className={styles.box4}>
                      <div className={styles.text3}>
                        <div>
                          <p>Final Bachelor Project</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box5}>
                      <div className={styles.text4}>
                        <div>
                          <p>Massey University </p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box6}>
                      <div className={styles.text5}>
                        <div>
                          <p>Wellington, New Zealand</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box7}>
                      <div className={styles.text6}>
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
                  <div className={styles.box8}>
                    <div className={styles.box9} />
                    <div className={styles.text7}>
                      <div>
                        <p>Cards &amp; Illustrations</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.text8}>
                    <div>
                      <p><span style={{ fontSize: "16px" }}>I illustrated and designed every card. There are 57 species cards in six categories, plus red and black risk cards, protection cards and action cards. Each species card shows its points, threat status and the risks it faces, so players can compare species at a glance.</span></p>
                    </div>
                  </div>
                  <div className={styles.box10}>
                    <div className={styles.box11}>
                      <div className={styles.text9}>
                        <div>
                          <p>Illustration</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box12}>
                      <div className={styles.text10}>
                        <div>
                          <p>Card Design</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box13}>
                      <div className={styles.text11}>
                        <div>
                          <p>Game Design</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.columns2Col2}>
                {/* Brand & Visual Identity: Box Right */}
                <div className={styles.brandVisualIdentityBoxRight}>
                  {/* Logo: Box */}
                  <div className={styles.logo}>
                    <div className={styles.image2}>
                      <Picture src="/images/erangers/02.jpg" alt="" aspectRatio={0.59} />
                    </div>
                    <div className={styles.image3}>
                      <Picture src="/images/erangers/03.png" alt="" aspectRatio={0.707} />
                    </div>
                    {/* Cards: all the cards in one browser with category tabs */}
                    <div className={styles.cards}>
                      <CardBrowser />
                    </div>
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
          <div className={styles.columns3}>
            <div className={styles.columns3Row}>
              <div className={styles.columns3Col1}>
                {/* Brand & Visual Identity: Box Left */}
                <div className={styles.brandVisualIdentityBoxLeft2}>
                  <div className={styles.box61}>
                    <div className={styles.box62} />
                    <div className={styles.text39}>
                      <div>
                        <p>Rules</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.text40}>
                    <div>
                      <p>I designed the rules as an accordion-fold sheet that opens out flat on the table. The front covers the aim, setting up, taking a turn and scoring, with the cards shown as examples. The back is a quick reference for every card type: species, red and black risks, protections and actions.</p>
                    </div>
                  </div>
                  <div className={styles.box63}>
                    <div className={styles.box64}>
                      <div className={styles.text41}>
                        <div>
                          <p>Rules Design</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box65}>
                      <div className={styles.text42}>
                        <div>
                          <p>Information Design</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box66}>
                      <div className={styles.text43}>
                        <div>
                          <p>Print Design</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.columns3Col2}>
                {/* Brand & Visual Identity: Box Right */}
                <div className={styles.brandVisualIdentityBoxRight2}>
                  {/* Logo: Box */}
                  <div className={styles.logo2}>
                    <div className={styles.image87}>
                      <Picture src="/images/erangers/87.jpg" alt="" aspectRatio={0.604} />
                    </div>
                  </div>
                  <div className={styles.columns4}>
                    <div className={styles.columns4Row}>
                      <div className={styles.columns4Col1}>
                        <div className={styles.box67}>
                          <div className={styles.image88}>
                            <Picture src="/images/erangers/88.jpg" alt="" aspectRatio={0.75} />
                          </div>
                        </div>
                      </div>
                      <div className={styles.columns4Col2}>
                        <div className={styles.box68}>
                          <div className={styles.image89}>
                            <Picture src="/images/erangers/89.jpg" alt="" aspectRatio={0.75} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={styles.columns5}>
                    <div className={styles.columns5Row}>
                      <div className={styles.columns5Col1}>
                        <div className={styles.box69}>
                          <div className={styles.image90}>
                            <Picture src="/images/erangers/90.jpg" alt="" aspectRatio={0.75} />
                          </div>
                        </div>
                      </div>
                      <div className={styles.columns5Col2}>
                        <div className={styles.box70}>
                          <div className={styles.image91}>
                            <Picture src="/images/erangers/91.jpg" alt="" aspectRatio={0.75} />
                          </div>
                        </div>
                      </div>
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
        <div className={styles.brandVisualIdentity3}>
          {/* Columns */}
          <div className={styles.columns6}>
            <div className={styles.columns6Row}>
              <div className={styles.columns6Col1}>
                {/* Brand & Visual Identity: Box Left */}
                <div className={styles.brandVisualIdentityBoxLeft3}>
                  <div className={styles.box71}>
                    <div className={styles.box72} />
                    <div className={styles.text44}>
                      <div>
                        <p>Packaging</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.text45}>
                    <div>
                      <p>I designed the box for the game, from the flat dieline to the finished mockups. The lid has a row of six species along its sides, one for each category, so the box shows what's inside before it's opened. The inside carries a DNA pattern, a nod to the environmental DNA at the heart of the game. The back explains the game in three steps: discover, watch out for risks, protect.</p>
                    </div>
                  </div>
                  <div className={styles.box73}>
                    <div className={styles.box74}>
                      <div className={styles.text46}>
                        <div>
                          <p>Packaging Design</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box75}>
                      <div className={styles.text47}>
                        <div>
                          <p>Dieline</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box76}>
                      <div className={styles.text48}>
                        <div>
                          <p>Print Design</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.columns6Col2}>
                {/* Brand & Visual Identity: Box Right */}
                <div className={styles.brandVisualIdentityBoxRight3}>
                  {/* Logo: Box */}
                  <div className={styles.logo3}>
                    <div className={styles.image92}>
                      <Picture src="/images/erangers/92.jpg" alt="" aspectRatio={0.707} />
                    </div>
                  </div>
                  <div className={styles.columns7}>
                    <div className={styles.columns7Row}>
                      <div className={styles.columns7Col1}>
                        <div className={styles.box77}>
                          <div className={styles.image93}>
                            <Picture src="/images/erangers/93.jpg" alt="" aspectRatio={0.75} />
                          </div>
                        </div>
                      </div>
                      <div className={styles.columns7Col2}>
                        <div className={styles.box78}>
                          <div className={styles.image94}>
                            <Picture src="/images/erangers/94.jpg" alt="" aspectRatio={0.75} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Typography: Box */}
                  <div className={styles.typography3}>
                    <p className={styles.p3}></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Brand & Visual Identity: Box */}
        <div className={styles.brandVisualIdentity4}>
          {/* Columns */}
          <div className={styles.columns8}>
            <div className={styles.columns8Row}>
              <div className={styles.columns8Col1}>
                {/* Brand & Visual Identity: Box Left */}
                <div className={styles.brandVisualIdentityBoxLeft4}>
                  <div className={styles.box79}>
                    <div className={styles.box80} />
                    <div className={styles.text49}>
                      <div>
                        <p>Playtesting</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.text50}>
                    <div>
                      <p>I tested eRangers with real players throughout the project, watching how they drew, played and scored their cards. Seeing where people hesitated, or reached for the rules sheet, showed me what needed to be clearer.</p>
                    </div>
                  </div>
                  <div className={styles.box81}>
                    <div className={styles.box82}>
                      <div className={styles.text51}>
                        <div>
                          <p>Playtesting</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box83}>
                      <div className={styles.text52}>
                        <div>
                          <p>Game Design</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box84}>
                      <div className={styles.text53}>
                        <div>
                          <p>Iteration</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.columns8Col2}>
                {/* Brand & Visual Identity: Box Right */}
                <div className={styles.brandVisualIdentityBoxRight4}>
                  {/* Logo: Box */}
                  <div className={styles.logo4}>
                    <div className={styles.image95}>
                      <Picture src="/images/erangers/95.jpg" alt="" aspectRatio={0.737} />
                    </div>
                  </div>
                  <div className={styles.columns9}>
                    <div className={styles.columns9Row}>
                      <div className={styles.columns9Col1}>
                        <div className={styles.box85}>
                          <div className={styles.image96}>
                            <Picture src="/images/erangers/96.jpg" alt="" aspectRatio={0.7514} />
                          </div>
                        </div>
                      </div>
                      <div className={styles.columns9Col2}>
                        <div className={styles.box86}>
                          <div className={styles.image97}>
                            <Picture src="/images/erangers/97.jpg" alt="" aspectRatio={0.7514} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={styles.image98}>
                    <Picture src="/images/erangers/02.jpg" alt="" aspectRatio={0.667} />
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
