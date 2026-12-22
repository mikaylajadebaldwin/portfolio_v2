import { ScrollArrows } from "../../components/ScrollArrows";
import { Picture } from "../../components/Picture";
import styles from "./page.module.css";

// "erangers" project page (copied from Builder.io)
export default function ErangersPage() {
  return (
    <main className={styles.page}>
      <ScrollArrows />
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
                    {/* Cards: Box */}
                    <div className={styles.cards}>
                      {/* Molluscs: Box */}
                      <div className={styles.molluscs}>
                        <div className={styles.box14}>
                          <div className={styles.text12}>
                            <div>
                              <p>MOLLUSCS</p>
                            </div>
                          </div>
                          <div className={styles.box15}>
                            <div className={styles.box16}>
                              <div className={styles.text13}>
                                <div>
                                  <p>‹</p>
                                </div>
                              </div>
                            </div>
                            <div className={styles.box17}>
                              <div className={styles.text14}>
                                <div>
                                  <p>›</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles.box18}>
                          <div className={styles.image4}>
                            <Picture src="/images/erangers/04.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image5}>
                            <Picture src="/images/erangers/05.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image6}>
                            <Picture src="/images/erangers/06.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image7}>
                            <Picture src="/images/erangers/07.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image8}>
                            <Picture src="/images/erangers/08.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image9}>
                            <Picture src="/images/erangers/09.jpg" alt="" aspectRatio={1.417} />
                          </div>
                        </div>
                      </div>
                      {/* Invertebrate: Box */}
                      <div className={styles.invertebrate}>
                        <div className={styles.box19}>
                          <div className={styles.text15}>
                            <div>
                              <p>INVERTEBRATE</p>
                            </div>
                          </div>
                          <div className={styles.box20}>
                            <div className={styles.box21}>
                              <div className={styles.text16}>
                                <div>
                                  <p>‹</p>
                                </div>
                              </div>
                            </div>
                            <div className={styles.box22}>
                              <div className={styles.text17}>
                                <div>
                                  <p>›</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles.box23}>
                          <div className={styles.image10}>
                            <Picture src="/images/erangers/10.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image11}>
                            <Picture src="/images/erangers/11.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image12}>
                            <Picture src="/images/erangers/12.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image13}>
                            <Picture src="/images/erangers/13.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image14}>
                            <Picture src="/images/erangers/14.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image15}>
                            <Picture src="/images/erangers/15.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image16}>
                            <Picture src="/images/erangers/16.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image17}>
                            <Picture src="/images/erangers/17.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image18}>
                            <Picture src="/images/erangers/18.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image19}>
                            <Picture src="/images/erangers/19.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image20}>
                            <Picture src="/images/erangers/20.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image21}>
                            <Picture src="/images/erangers/21.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image22}>
                            <Picture src="/images/erangers/22.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image23}>
                            <Picture src="/images/erangers/23.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image24}>
                            <Picture src="/images/erangers/24.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image25}>
                            <Picture src="/images/erangers/25.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image26}>
                            <Picture src="/images/erangers/26.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image27}>
                            <Picture src="/images/erangers/27.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image28}>
                            <Picture src="/images/erangers/28.jpg" alt="" aspectRatio={1.417} />
                          </div>
                        </div>
                      </div>
                      {/* Reptiles & Amphibians: Box */}
                      <div className={styles.reptilesAmphibians}>
                        <div className={styles.box24}>
                          <div className={styles.text18}>
                            <div>
                              <p>REPTILES &amp; AMPHIBIANS</p>
                            </div>
                          </div>
                          <div className={styles.box25}>
                            <div className={styles.box26}>
                              <div className={styles.text19}>
                                <div>
                                  <p>‹</p>
                                </div>
                              </div>
                            </div>
                            <div className={styles.box27}>
                              <div className={styles.text20}>
                                <div>
                                  <p>›</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles.box28}>
                          <div className={styles.image29}>
                            <Picture src="/images/erangers/29.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image30}>
                            <Picture src="/images/erangers/30.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image31}>
                            <Picture src="/images/erangers/31.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image32}>
                            <Picture src="/images/erangers/32.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image33}>
                            <Picture src="/images/erangers/33.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image34}>
                            <Picture src="/images/erangers/34.jpg" alt="" aspectRatio={1.417} />
                          </div>
                        </div>
                      </div>
                      {/* Algae: Box */}
                      <div className={styles.algae}>
                        <div className={styles.box29}>
                          <div className={styles.text21}>
                            <div>
                              <p>ALGAE</p>
                            </div>
                          </div>
                          <div className={styles.box30}>
                            <div className={styles.box31}>
                              <div className={styles.text22}>
                                <div>
                                  <p>‹</p>
                                </div>
                              </div>
                            </div>
                            <div className={styles.box32}>
                              <div className={styles.text23}>
                                <div>
                                  <p>›</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles.box33}>
                          <div className={styles.image35}>
                            <Picture src="/images/erangers/35.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image36}>
                            <Picture src="/images/erangers/36.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image37}>
                            <Picture src="/images/erangers/37.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image38}>
                            <Picture src="/images/erangers/38.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image39}>
                            <Picture src="/images/erangers/39.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image40}>
                            <Picture src="/images/erangers/40.jpg" alt="" aspectRatio={1.417} />
                          </div>
                        </div>
                      </div>
                      {/* Birds: Box */}
                      <div className={styles.birds}>
                        <div className={styles.box34}>
                          <div className={styles.text24}>
                            <div>
                              <p>BIRDS</p>
                            </div>
                          </div>
                          <div className={styles.box35}>
                            <div className={styles.box36}>
                              <div className={styles.text25}>
                                <div>
                                  <p>‹</p>
                                </div>
                              </div>
                            </div>
                            <div className={styles.box37}>
                              <div className={styles.text26}>
                                <div>
                                  <p>›</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles.box38}>
                          <div className={styles.image41}>
                            <Picture src="/images/erangers/41.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image42}>
                            <Picture src="/images/erangers/42.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image43}>
                            <Picture src="/images/erangers/43.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image44}>
                            <Picture src="/images/erangers/44.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image45}>
                            <Picture src="/images/erangers/45.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image46}>
                            <Picture src="/images/erangers/46.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image47}>
                            <Picture src="/images/erangers/47.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image48}>
                            <Picture src="/images/erangers/48.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image49}>
                            <Picture src="/images/erangers/49.jpg" alt="" aspectRatio={1.417} />
                          </div>
                        </div>
                      </div>
                      {/* Fish: Box */}
                      <div className={styles.fish}>
                        <div className={styles.box39}>
                          <div className={styles.text27}>
                            <div>
                              <p>FISH</p>
                            </div>
                          </div>
                          <div className={styles.box40}>
                            <div className={styles.box41}>
                              <div className={styles.text28}>
                                <div>
                                  <p>‹</p>
                                </div>
                              </div>
                            </div>
                            <div className={styles.box42}>
                              <div className={styles.text29}>
                                <div>
                                  <p>›</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles.box43}>
                          <div className={styles.image50}>
                            <Picture src="/images/erangers/50.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image51}>
                            <Picture src="/images/erangers/51.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image52}>
                            <Picture src="/images/erangers/52.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image53}>
                            <Picture src="/images/erangers/53.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image54}>
                            <Picture src="/images/erangers/54.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image55}>
                            <Picture src="/images/erangers/55.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image56}>
                            <Picture src="/images/erangers/56.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image57}>
                            <Picture src="/images/erangers/57.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image58}>
                            <Picture src="/images/erangers/58.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image59}>
                            <Picture src="/images/erangers/59.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image60}>
                            <Picture src="/images/erangers/60.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image61}>
                            <Picture src="/images/erangers/61.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image62}>
                            <Picture src="/images/erangers/62.jpg" alt="" aspectRatio={1.417} />
                          </div>
                        </div>
                      </div>
                      {/* Risks: Box */}
                      <div className={styles.risks}>
                        <div className={styles.box44}>
                          <div className={styles.text30}>
                            <div>
                              <p>RISKS</p>
                            </div>
                          </div>
                          <div className={styles.box45}>
                            <div className={styles.box46}>
                              <div className={styles.text31}>
                                <div>
                                  <p>‹</p>
                                </div>
                              </div>
                            </div>
                            <div className={styles.box47}>
                              <div className={styles.text32}>
                                <div>
                                  <p>›</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles.box48}>
                          <div className={styles.image63}>
                            <Picture src="/images/erangers/63.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image64}>
                            <Picture src="/images/erangers/64.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image65}>
                            <Picture src="/images/erangers/65.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image66}>
                            <Picture src="/images/erangers/66.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image67}>
                            <Picture src="/images/erangers/67.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image68}>
                            <Picture src="/images/erangers/68.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image69}>
                            <Picture src="/images/erangers/69.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image70}>
                            <Picture src="/images/erangers/70.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image71}>
                            <Picture src="/images/erangers/71.jpg" alt="" aspectRatio={1.417} />
                          </div>
                        </div>
                      </div>
                      {/* Black Risks: Box */}
                      <div className={styles.blackRisks}>
                        <div className={styles.box49}>
                          {/* Black Risks */}
                          <div className={styles.blackRisks2}>
                            <div>
                              <p>BLACK RISKS</p>
                            </div>
                          </div>
                        </div>
                        <div className={styles.box50}>
                          <div className={styles.image72}>
                            <Picture src="/images/erangers/72.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image73}>
                            <Picture src="/images/erangers/73.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image74}>
                            <Picture src="/images/erangers/74.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image75}>
                            <Picture src="/images/erangers/75.jpg" alt="" aspectRatio={1.417} />
                          </div>
                        </div>
                      </div>
                      {/* Protection: Box */}
                      <div className={styles.protection}>
                        <div className={styles.box51}>
                          <div className={styles.text33}>
                            <div>
                              <p>PROTECTIONS</p>
                            </div>
                          </div>
                          <div className={styles.box52}>
                            <div className={styles.box53}>
                              <div className={styles.text34}>
                                <div>
                                  <p>‹</p>
                                </div>
                              </div>
                            </div>
                            <div className={styles.box54}>
                              <div className={styles.text35}>
                                <div>
                                  <p>›</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles.box55}>
                          <div className={styles.image76}>
                            <Picture src="/images/erangers/76.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image77}>
                            <Picture src="/images/erangers/77.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image78}>
                            <Picture src="/images/erangers/78.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image79}>
                            <Picture src="/images/erangers/79.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image80}>
                            <Picture src="/images/erangers/80.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image81}>
                            <Picture src="/images/erangers/81.jpg" alt="" aspectRatio={1.417} />
                          </div>
                        </div>
                      </div>
                      {/* Actions: Box */}
                      <div className={styles.actions}>
                        <div className={styles.box56}>
                          <div className={styles.text36}>
                            <div>
                              <p>ACTIONS</p>
                            </div>
                          </div>
                          <div className={styles.box57}>
                            <div className={styles.box58}>
                              <div className={styles.text37}>
                                <div>
                                  <p>‹</p>
                                </div>
                              </div>
                            </div>
                            <div className={styles.box59}>
                              <div className={styles.text38}>
                                <div>
                                  <p>›</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles.box60}>
                          <div className={styles.image82}>
                            <Picture src="/images/erangers/82.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image83}>
                            <Picture src="/images/erangers/83.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image84}>
                            <Picture src="/images/erangers/84.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image85}>
                            <Picture src="/images/erangers/85.jpg" alt="" aspectRatio={1.417} />
                          </div>
                          <div className={styles.image86}>
                            <Picture src="/images/erangers/86.jpg" alt="" aspectRatio={1.417} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Typography: Box */}
                  <div className={styles.typography} style={{ fontFamily: "Aptos, 'Segoe UI', Figtree, sans-serif" }}>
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
                  <div className={styles.typography2} style={{ fontFamily: "Aptos, 'Segoe UI', Figtree, sans-serif" }}>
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
                  <div className={styles.typography3} style={{ fontFamily: "Aptos, 'Segoe UI', Figtree, sans-serif" }}>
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
