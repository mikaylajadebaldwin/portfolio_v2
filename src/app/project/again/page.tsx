import { Picture } from "../../components/Picture";
import styles from "./page.module.css";

// "again" project page (copied from Builder.io)
export default function AgainPage() {
  return (
    <main className={styles.page}>
      {/* Header: Box */}
      <div className={styles.header}>
        <div className={styles.columns}>
          <div className={styles.columnsRow}>
            <div className={styles.columnsCol1}>
              <div className={styles.image}>
                <Picture src="/images/again/01.svg" alt="" aspectRatio={1} fit="contain" />
              </div>
            </div>
            <div className={styles.columnsCol2}>
              <div className={styles.box}>
                <div className={styles.box2}>
                  <div className={styles.text}>
                    <div>
                      <p>a:gain ApS</p>
                    </div>
                  </div>
                </div>
                {/* Description: Box */}
                <div className={styles.description}>
                  <div className={styles.text2}>
                    <div>
                      <p>As a small company, we all take on many roles. At again I developed the full visual identity, designed and built the website, photographed our projects and produced the marketing material. Everything is designed to support sales and to make again look the same wherever customers meet it.</p>
                    </div>
                  </div>
                  <div className={styles.box3}>
                    <div className={styles.box4}>
                      <div className={styles.text3}>
                        <div>
                          <p>Graphic &amp; Web Designer</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box5}>
                      <div className={styles.text4}>
                        <div>
                          <p>August 2023 - Present</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box6}>
                      <div className={styles.text5}>
                        <div>
                          <p>Copenhagen, Denmark</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box7}>
                      <div className={styles.text6}>
                        <div>
                          <p><a href="https://www.again.dk/" rel="noopener noreferrer" target="_blank">again.dk</a></p>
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
                        <p>Brand &amp; Visual Identity</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.text8}>
                    <div>
                      <p>I built a full visual identity around again's existing logo: the colour palette, brand patterns and typography. I also made a brand guidelines website so everyone in the company can keep their work consistent.</p>
                    </div>
                  </div>
                  <div className={styles.box10}>
                    <div className={styles.box11}>
                      <div className={styles.text9}>
                        <div>
                          <p>Visual Identity</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box12}>
                      <div className={styles.text10}>
                        <div>
                          <p>Brand Guidelines</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box13}>
                      <div className={styles.text11}>
                        <div>
                          <p>Design Systems</p>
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
                      <Picture src="/images/again/02.svg" alt="" aspectRatio={0.35} />
                    </div>
                  </div>
                  {/* Patterns: Box */}
                  <div className={styles.patterns}>
                    <div className={styles.text12}>
                      <div>
                        <p>Brand Patterns</p>
                      </div>
                    </div>
                    <div className={styles.text13}>
                      <div>
                        <p><span style={{ fontSize: "16px" }}>Our patterns are derived from the a:gain logo, using the “:” as a repeating element. They extend the identity in a subtle and structured way, adding texture without competing with content. Patterns follow the same tonal principles as the colour palette and always stay within one colour direction, either cool or warm. </span></p>
                      </div>
                    </div>
                    <div className={styles.columns3}>
                      <div className={styles.columns3Row}>
                        <div className={styles.columns3Col1}>
                          <div className={styles.box14}>
                            <div className={styles.image3}>
                              <Picture src="/images/again/03.svg" alt="" aspectRatio={0.707} />
                            </div>
                          </div>
                        </div>
                        <div className={styles.columns3Col2}>
                          <div className={styles.box15}>
                            <div className={styles.image4}>
                              <Picture src="/images/again/04.svg" alt="" aspectRatio={0.707} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Colour Palette: Box */}
                  <div className={styles.colourPalette}>
                    <div className={styles.text14}>
                      <div>
                        <p>Colour Palette</p>
                      </div>
                    </div>
                    <div className={styles.text15}>
                      <div>
                        <p><span style={{ fontSize: "16px" }}>a:gain’s brand colours reflect both our material foundation and our professional, forward-looking approach. The palette is built around two complementary worlds.</span></p>
                        <p><br /></p>
                        <ul><li><strong style={{ fontSize: "16px" }}>The greens and teals</strong><span style={{ fontSize: "16px" }}> express our role in the built environment, precise, reliable, and rooted in measurable impact. They reflect our contribution to the green transition, where documentation, performance, and responsible solutions are essential.</span></li></ul>
                        <p><br /></p>
                        <ul><li><strong style={{ fontSize: "16px" }}>The warmer tones, browns and oranges, </strong><span style={{ fontSize: "16px" }}>bring materiality and warmth. They reference the origin of our products: reclaimed resources, natural materials, and the physical reality of construction.</span></li></ul>
                        <p><br /></p>
                      </div>
                    </div>
                    {/* Swatches: Box */}
                    <div className={styles.swatches}>
                      <div className={styles.box16}>
                        <div>
                          <span className={styles.text16}>
                            Forest Green
                          </span>
                        </div>
                        <div>
                          <span className={styles.text17}>
                            #022f20
                          </span>
                        </div>
                      </div>
                      <div className={styles.box19}>
                        <div>
                          <span className={styles.text18}>
                            Alpine Green
                          </span>
                        </div>
                        <div>
                          <span className={styles.text19}>
                            #429b7f
                          </span>
                        </div>
                      </div>
                      <div className={styles.box22}>
                        <div>
                          <span className={styles.text20}>
                            Nordic Mist
                          </span>
                        </div>
                        <div>
                          <span className={styles.text21}>
                            #bce2d2
                          </span>
                        </div>
                      </div>
                      <div className={styles.box25}>
                        <div>
                          <span className={styles.text22}>
                            Morning Cloud
                          </span>
                        </div>
                        <div className={styles.box27}>
                          <span>
                            #f9f7f0
                          </span>
                        </div>
                      </div>
                      <div className={styles.box28}>
                        <div className={styles.box29}>
                          <span className={styles.text24}>
                            Sand Dune
                          </span>
                        </div>
                        <div>
                          <span className={styles.text25}>
                            #eddcc8
                          </span>
                        </div>
                      </div>
                      <div className={styles.box31}>
                        <div>
                          <span className={styles.text26}>
                            Sunset Orange
                          </span>
                        </div>
                        <div>
                          <span className={styles.text27}>
                            #ec8231
                          </span>
                        </div>
                      </div>
                      <div className={styles.box34}>
                        <div className={styles.box35}>
                          <span className={styles.text28}>
                            Dark Wood
                          </span>
                        </div>
                        <div>
                          <span className={styles.text29}>
                            #60301b
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Tonal Direction: Box */}
                  <div className={styles.tonalDirection}>
                    <div className={styles.text30}>
                      <div>
                        <p>Tonal Direction</p>
                      </div>
                    </div>
                    <div className={styles.text31}>
                      <div>
                        <p><span style={{ fontSize: "16px" }}>The palette is divided into two distinct colour worlds:</span></p>
                        <p><br /></p>
                        <ul><li><strong style={{ fontSize: "16px" }}>Cool tones (greens and neutrals)</strong><span style={{ fontSize: "16px" }}> Used to express professionalism, clarity, and a forward-looking approach.</span></li></ul>
                        <p><br /></p>
                        <ul><li><strong style={{ fontSize: "16px" }}>Warm tones (browns and oranges) </strong><span style={{ fontSize: "16px" }}>Used to emphasise materiality, tactility, and the origin of our products.</span></li><li><br /></li></ul>
                      </div>
                    </div>
                    <div className={styles.box37}>
                      <div className={styles.box38}>
                        <div className={styles.box39}>
                          <span className={styles.span}></span>
                          <span className={styles.span2}></span>
                        </div>
                        <p className={styles.p}>
                          <span className={styles.text32}>
                            {" "}We deliver products that meet high performance, documentation, safety, &amp; industry standards.{" "}
                          </span>
                        </p>
                        <p className={styles.p2}>
                          <span className={styles.text33}>
                            Every time
                          </span>
                        </p>
                        <a className={styles.a} href="#">
                          <span className={styles.text34}>
                            {" "}Learn more{" "}
                          </span>
                        </a>
                      </div>
                      <div className={styles.image5}>
                        <Picture src="/images/again/05.jpg" alt="" aspectRatio={0.667} position="" />
                      </div>
                      <div className={styles.image6}>
                        <Picture src="/images/again/06.jpg" alt="" aspectRatio={0.667} position="" />
                      </div>
                    </div>
                    <div className={styles.box40}>
                      <div className={styles.box41}>
                        <div className={styles.box42}>
                          <span className={styles.span3}></span>
                          <span className={styles.span4}></span>
                        </div>
                        <p className={styles.p3}>
                          <span className={styles.text35}>
                            {" "}We deliver products that meet high performance, documentation, safety, &amp; industry standards.{" "}
                          </span>
                        </p>
                        <p className={styles.p4}>
                          <span className={styles.text36}>
                            Every time
                          </span>
                        </p>
                        <a className={styles.a2} href="#">
                          <span className={styles.text37}>
                            {" "}Learn more{" "}
                          </span>
                        </a>
                      </div>
                      <div className={styles.image7}>
                        <Picture src="/images/again/07.jpg" alt="" aspectRatio={0.667} />
                      </div>
                      <div className={styles.image8}>
                        <Picture src="/images/again/08.jpg" alt="" aspectRatio={0.667} position="" />
                      </div>
                    </div>
                  </div>
                  {/* Typography: Box */}
                  <div className={styles.typography} style={{ fontFamily: "var(--font-aptos), sans-serif" }}>
                    {/* TONAL DIRECTION... */}
                    <div className={styles.tonalDirection2}>
                      <div>
                        <p>Typography</p>
                      </div>
                    </div>
                    <div className={styles.text38}>
                      <div>
                        <p>Aptos is the one typeface we use at a:gain. It's clean, modern and easy to read at small sizes, which keeps everything we publish consistent, from the website to proposals and presentations.</p>
                        <p><br /></p>
                        <p>I chose it because it's simple and professional. Too many unique elements in our branding would make us feel overly creative and less like a serious player in the market. A trustworthy, straightforward typeface keeps us grounded and lets the other brand elements, like the patterns and colours, create our uniqueness.</p>
                      </div>
                    </div>
                    <div className={styles.box43}>
                      <div className={styles.box44}>
                        <span className={styles.span5}>
                          <span className={styles.text39}>
                            Aa
                          </span>
                        </span>
                        <div className={styles.box45}>
                          <div className={styles.box46}>
                            <span className={styles.text40}>
                              Regular 400
                            </span>
                          </div>
                          <div className={styles.box47}>
                            <span className={styles.text41}>
                              SemiBold 600
                            </span>
                          </div>
                          <div className={styles.box48}>
                            <span>
                              Bold 700
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className={styles.box49}>
                        <div className={styles.box50}>
                          <span className={styles.span6}>
                            <span className={styles.text43}>
                              Hero
                            </span>
                          </span>
                          <span className={styles.span7}>
                            <span className={styles.text44}>
                              60 / 70
                            </span>
                          </span>
                        </div>
                        <div className={styles.box51}>
                          <span className={styles.span8}>
                            <span className={styles.text45}>
                              Page Heading
                            </span>
                          </span>
                          <span className={styles.span9}>
                            <span className={styles.text46}>
                              50 / 54
                            </span>
                          </span>
                        </div>
                        <div className={styles.box52}>
                          <span className={styles.span10}>
                            <span className={styles.text47}>
                              Lead / Pull Quote
                            </span>
                          </span>
                          <span className={styles.span11}>
                            <span className={styles.text48}>
                              30 / 36
                            </span>
                          </span>
                        </div>
                        <div className={styles.box53}>
                          <span className={styles.span12}>
                            <span className={styles.text49}>
                              Sub-Heading
                            </span>
                          </span>
                          <span className={styles.span13}>
                            <span className={styles.text50}>
                              22 / 28
                            </span>
                          </span>
                        </div>
                        <div className={styles.box54}>
                          <span className={styles.span14}>
                            <span className={styles.text51}>
                              Body text for copy and labels
                            </span>
                          </span>
                          <span className={styles.span15}>
                            <span className={styles.text52}>
                              16 / 22
                            </span>
                          </span>
                        </div>
                        <div className={styles.box55}>
                          <span className={styles.span16}>
                            <span className={styles.text53}>
                              Navigation
                            </span>
                          </span>
                          <span className={styles.span17}>
                            <span className={styles.text54}>
                              14 / 18
                            </span>
                          </span>
                        </div>
                        <div className={styles.box56}>
                          <span className={styles.span18}>
                            <span className={styles.text55}>
                              Fine print, captions and notes
                            </span>
                          </span>
                          <span className={styles.span19}>
                            <span className={styles.text56}>
                              12 / 16
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className={styles.p5}>
                      <span className={styles.text57}>
                        {" "}Web scale in px (size / line height), previewed at reduced size.{" "}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Website: Box */}
        <div className={styles.website}>
          {/* Columns */}
          <div className={styles.columns4}>
            <div className={styles.columns4Row}>
              <div className={styles.columns4Col1}>
                {/* Website: Box Left */}
                <div className={styles.websiteBoxLeft}>
                  <div className={styles.box57}>
                    <div className={styles.box58} />
                    <div className={styles.text58}>
                      <div>
                        <p>Website Design &amp; Development</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.text59}>
                    <div>
                      <p>I designed the whole again.dk website and built every page in Builder.io. I structured the data so the site stays dynamic and easy to maintain, and worked closely with our software developer throughout.</p>
                    </div>
                  </div>
                  <div className={styles.box59}>
                    <div className={styles.box60}>
                      <div className={styles.text60}>
                        <div>
                          <p>UI design</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box61}>
                      <div className={styles.text61}>
                        <div>
                          <p>Front End</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box62}>
                      <div className={styles.text62}>
                        <div>
                          <p>Design Systems</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Box */}
                  <div className={styles.box63}>
                    <div className={styles.text63}>
                      <div>
                        <p><a href="https://www.again.dk/" rel="noopener noreferrer" target="_blank">again.dk</a></p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.columns4Col2}>
                {/* Website: Box Right */}
                <div className={styles.websiteBoxRight}>
                  {/* iFrame: Box */}
                  <div className={styles.iframe}>
                    <div className={styles.box64}>
                      <div className={styles.box65} />
                      <div className={styles.box66} />
                      <div className={styles.box67} />
                      <div className={styles.box68}>
                        <div className={styles.text64}>
                          again.dk
                        </div>
                      </div>
                    </div>
                    <div className={styles.box69}>
                      <div className={styles.image9}>
                        <Picture src="/images/again/09.jpg" alt="" aspectRatio={0.646} />
                      </div>
                    </div>
                  </div>
                  {/* Mockup: Box */}
                  <div className={styles.mockup}>
                    <div className={styles.text65}>
                      <div>
                        <p>Mockup</p>
                      </div>
                    </div>
                    <div className={styles.text66}>
                      <div>
                        <p>Every page is designed to work on desktop, tablet and mobile. Project references, maps and product details reflow to keep the layout clear on any screen.</p>
                      </div>
                    </div>
                    <div className={styles.image10}>
                      <Picture src="/images/again/10.png" alt="" aspectRatio={0.36} />
                    </div>
                  </div>
                  {/* Button Guide: Box */}
                  <div className={styles.buttonGuide}>
                    <div className={styles.text67}>
                      <div>
                        <p>Button Guide</p>
                      </div>
                    </div>
                    <div className={styles.text68}>
                      <div>
                        <p>Buttons are the most repeated element on the site, so I documented every state and background. Anyone adding a page can pick the right button without guessing.</p>
                      </div>
                    </div>
                    {/* Sections : Box */}
                    <div className={styles.sections}>
                      {/* Default buttons: Box */}
                      <div className={styles.defaultButtons}>
                        <div style={{ fontWeight: "bold", marginBottom: "14px" }}>
                          <span className={styles.text69}>
                            Default Buttons
                          </span>
                        </div>
                        <p className={styles.p6}>
                          <span className={styles.text70}>
                            Support common actions and can appear multiple times per viewport, they are visually subordinate to the attention CTA.
                          </span>
                        </p>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", textAlign: "center", margin: "30px 0" }}>
                          <div>
                            <span className={styles.text71}>
                              Default
                            </span>
                            <div className={styles.box73} style={{ border: "1px solid #123c32", borderRadius: "30px", marginTop: "14px" }}>
                              <span className={styles.text72}>
                                Button
                              </span>
                            </div>
                          </div>
                          <div>
                            <span className={styles.text73}>
                              Hover
                            </span>
                            <div className={styles.box75} style={{ background: "#f47d2c", color: "white", borderRadius: "30px", marginTop: "14px" }}>
                              <span className={styles.text74}>
                                Button
                              </span>
                            </div>
                          </div>
                          <div>
                            <span className={styles.text75}>
                              Selected
                            </span>
                            <div className={styles.box77} style={{ background: "#f47d2c", color: "white", borderRadius: "30px", marginTop: "14px" }}>
                              <span className={styles.text76}>
                                Button
                              </span>
                            </div>
                          </div>
                          <div>
                            <span className={styles.text77}>
                              Disabled
                            </span>
                            <div className={styles.box79} style={{ border: "1px solid #123c32", opacity: 0.4, borderRadius: "30px", marginTop: "14px" }}>
                              <span className={styles.text78}>
                                Button
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Attention CTA: Box */}
                      <div className={styles.attentionCta}>
                        <div style={{ fontWeight: "bold", marginBottom: "14px" }}>
                          <span className={styles.text79}>
                            Attention CTA Default
                          </span>
                        </div>
                        <p>
                          <span className={styles.text80}>
                            Attention CTAs draw focus and establish visual hierarchy. Limit them to one per viewport to maintain clarity.
                          </span>
                        </p>
                        <div className={styles.box81} style={{ gridTemplateColumns: "repeat(3, 1fr)", gap: "14px", textAlign: "center", margin: "30px 0 42px", display: "grid" }}>
                          <div>
                            <span className={styles.text81}>
                              Default
                            </span>
                            <div className={styles.box83} style={{ background: "#f47d2c", color: "white", borderRadius: "30px", marginTop: "14px" }}>
                              <span className={styles.text82}>
                                Button
                              </span>
                            </div>
                            <div style={{ color: "#f47d2c", marginTop: "8px" }}>
                              <span className={styles.text83}>
                                Sunset Orange
                              </span>
                            </div>
                          </div>
                          <div>
                            <span className={styles.text84}>
                              Hover
                            </span>
                            <div className={styles.box86} style={{ background: "#d4752c", color: "white", borderRadius: "30px", marginTop: "14px" }}>
                              <span className={styles.text85}>
                                Button
                              </span>
                            </div>
                            <div style={{ color: "#f47d2c", marginTop: "8px" }}>
                              <span className={styles.text86}>
                                10% darker
                              </span>
                              <br />
                              <span className={styles.text87}>
                                #d4752c
                              </span>
                            </div>
                          </div>
                          <div>
                            <span className={styles.text88}>
                              Disabled
                            </span>
                            <div className={styles.box89} style={{ background: "#f47d2c", color: "white", opacity: 0.4, borderRadius: "30px", marginTop: "14px" }}>
                              <span className={styles.text89}>
                                Button
                              </span>
                            </div>
                            <div style={{ color: "#f47d2c", marginTop: "8px" }}>
                              <span className={styles.text90}>
                                <p>Sunset Orange</p>
                                <p>40% opacity</p>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Attention CTA Alpine Green: Box */}
                      <div className={styles.attentionCtaAlpineGreen}>
                        <div style={{ fontWeight: "bold", marginBottom: "14px" }}>
                          <span className={styles.text91}>
                            Attention CTA Alpine Green
                          </span>
                        </div>
                        <div className={styles.box92} style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px", textAlign: "center", margin: "30px 0 42px" }}>
                          <div>
                            <span className={styles.text92}>
                              Default
                            </span>
                            <div className={styles.box94} style={{ background: "#3b9c82", color: "white", borderRadius: "30px", marginTop: "14px" }}>
                              <span className={styles.text93}>
                                Button
                              </span>
                            </div>
                            <div style={{ color: "#3b9c82", marginTop: "8px" }}>
                              <span className={styles.text94}>
                                Alpine Green
                              </span>
                            </div>
                          </div>
                          <div>
                            <span className={styles.text95}>
                              Hover
                            </span>
                            <div className={styles.box97} style={{ background: "#347e67", color: "white", borderRadius: "30px", marginTop: "14px" }}>
                              <span className={styles.text96}>
                                Button
                              </span>
                            </div>
                            <div style={{ color: "#3b9c82", marginTop: "8px" }}>
                              <span className={styles.text97}>
                                10% darker
                              </span>
                              <br />
                              <span className={styles.text98}>
                                #3b8c73
                              </span>
                            </div>
                          </div>
                          <div>
                            <span className={styles.text99}>
                              Disabled
                            </span>
                            <br />
                            <div className={styles.box100} style={{ background: "#3b9c82", color: "white", opacity: 0.4, borderRadius: "30px", marginTop: "14px" }}>
                              <span className={styles.text100}>
                                Button
                              </span>
                            </div>
                            <div style={{ color: "#3b9c82", marginTop: "8px" }}>
                              <span className={styles.text101}>
                                <p>Alpine Green</p>
                                <p>40% opacity</p>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Sand Dune Background: Box */}
                      <div className={styles.sandDuneBackground}>
                        <div className={styles.box102}>
                          <span className={styles.text102}>
                            Sand Dune background
                          </span>
                        </div>
                        <p>
                          <span className={styles.text103}>
                            Button styles adapt to different{" "}
                          </span>
                          <b>
                            <span className={styles.text104}>
                              background colours
                            </span>
                          </b>
                          <span className={styles.text105}>
                            {" "}to ensure sufficient contrast, readability, and a consistent visual hierarchy across the interface.
                          </span>
                        </p>
                        <div className={styles.box103} style={{ padding: "28px 20px", margin: "24px 0 36px" }}>
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", textAlign: "center", alignItems: "center" }}>
                            <div>
                              <span className={styles.text106}>
                                Default
                              </span>
                              <div className={styles.box106} style={{ border: "1px solid #70442f", borderRadius: "30px", marginTop: "14px" }}>
                                <span className={styles.text107}>
                                  Button
                                </span>
                              </div>
                            </div>
                            <div>
                              <span className={styles.text108}>
                                Hover
                              </span>
                              <div className={styles.box108} style={{ background: "#f47d2c", color: "white", borderRadius: "30px", marginTop: "14px" }}>
                                <span className={styles.text109}>
                                  Button
                                </span>
                              </div>
                            </div>
                            <div>
                              <span className={styles.text110}>
                                Selected
                              </span>
                              <div className={styles.box110} style={{ background: "#f47d2c", color: "white", borderRadius: "30px", marginTop: "14px" }}>
                                <span className={styles.text111}>
                                  Button
                                </span>
                              </div>
                            </div>
                            <div>
                              <span className={styles.text112}>
                                Disabled
                              </span>
                              <br />
                              <div className={styles.box112} style={{ border: "1px solid #70442f", opacity: 0.4, borderRadius: "30px", marginTop: "14px" }}>
                                <span className={styles.text113}>
                                  Button
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Nordic Mist: Box */}
                      <div className={styles.nordicMist}>
                        <div style={{ fontWeight: "bold", marginBottom: "14px" }}>
                          <span className={styles.text114}>
                            Nordic Mist background
                          </span>
                        </div>
                        <div style={{ background: "#bce2d3", padding: "28px 20px", margin: "24px 0 36px" }}>
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", textAlign: "center", alignItems: "center" }}>
                            <div>
                              <span className={styles.text115}>
                                Default
                              </span>
                              <div className={styles.box117} style={{ border: "1px solid #123c32", borderRadius: "30px", marginTop: "14px" }}>
                                <span className={styles.text116}>
                                  Button
                                </span>
                              </div>
                            </div>
                            <div>
                              <span className={styles.text117}>
                                Hover
                              </span>
                              <div className={styles.box119} style={{ background: "#3b9c82", color: "white", borderRadius: "30px", marginTop: "14px" }}>
                                <span className={styles.text118}>
                                  Button
                                </span>
                              </div>
                            </div>
                            <div>
                              <span className={styles.text119}>
                                Selected
                              </span>
                              <div className={styles.box121} style={{ background: "#3b9c82", color: "white", borderRadius: "30px", marginTop: "14px" }}>
                                <span className={styles.text120}>
                                  Button
                                </span>
                              </div>
                            </div>
                            <div>
                              <span className={styles.text121}>
                                Disabled
                              </span>
                              <br />
                              <div className={styles.box123} style={{ border: "1px solid #123c32", opacity: 0.4, borderRadius: "30px", marginTop: "14px" }}>
                                <span className={styles.text122}>
                                  Button
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Other pages: Box */}
                  <div className={styles.otherPages}>
                    <div className={styles.text123}>
                      <div>
                        <p>Project References</p>
                      </div>
                    </div>
                    <div className={styles.text124}>
                      <div>
                        <p>The site showcases more than 50 projects, so I built it to scale. I created one data model for all project information and used Builder.io symbols for the repeated page elements. Symbols work like components: I edit one in a single place and the change appears on every page that uses it.</p>
                      </div>
                    </div>
                    {/* Østerbrogade reference: Box */}
                    <div className={styles.sterbrogadeReference}>
                      <div className={styles.box124}>
                        <div className={styles.image11}>
                          <Picture src="/images/again/11.jpg" alt="" aspectRatio={0.646} />
                        </div>
                      </div>
                      <div className={styles.box125}>
                        <div className={styles.image12}>
                          <Picture src="/images/again/12.jpg" alt="" aspectRatio={0.458} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Product Photography: Box */}
        <div className={styles.productPhotography}>
          {/* Columns */}
          <div className={styles.columns5}>
            <div className={styles.columns5Row}>
              <div className={styles.columns5Col1}>
                {/* Product Photography: Box Left */}
                <div className={styles.productPhotographyBoxLeft}>
                  <div className={styles.box126}>
                    <div className={styles.box127} />
                    <div className={styles.text125}>
                      <div>
                        <p>Photography</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.text126}>
                    <div>
                      <p>I photographed our delivered products on location, to show real results in real buildings. I used natural colour grading so the materials look as they do in person, which helps build trust with customers.</p>
                    </div>
                  </div>
                  <div className={styles.box128}>
                    <div className={styles.box129}>
                      <div className={styles.text127}>
                        <div>
                          <p>Product Photography</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box130}>
                      <div className={styles.text128}>
                        <div>
                          <p>Colour Grading</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box131}>
                      <div className={styles.text129}>
                        <div>
                          <p>Art Direction</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.columns5Col2}>
                {/* Product Photography: Box Right */}
                <div className={styles.productPhotographyBoxRight}>
                  {/* Photography: Box */}
                  <div className={styles.photography}>
                    <div className={styles.box132}>
                      <div className={styles.image13}>
                        <Picture src="/images/again/13.jpg" alt="" aspectRatio={0.667} />
                      </div>
                      <div className={styles.image14}>
                        <Picture src="/images/again/14.jpg" alt="" aspectRatio={1.5} />
                      </div>
                    </div>
                    <div className={styles.box133}>
                      <div className={styles.image15}>
                        <Picture src="/images/again/15.jpg" alt="" aspectRatio={1.5} />
                      </div>
                      <div className={styles.image16}>
                        <Picture src="/images/again/07.jpg" alt="" aspectRatio={0.667} />
                      </div>
                    </div>
                    <div className={styles.box134}>
                      <div className={styles.image17}>
                        <Picture src="/images/again/16.jpg" alt="" aspectRatio={0.667} />
                      </div>
                      <div className={styles.image18}>
                        <Picture src="/images/again/17.jpg" alt="" aspectRatio={0.667} position="left" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Marketing Material: Box */}
        <div className={styles.marketingMaterial}>
          {/* Columns */}
          <div className={styles.columns6}>
            <div className={styles.columns6Row}>
              <div className={styles.columns6Col1}>
                {/* Marketing Material: Box Left */}
                <div className={styles.marketingMaterialBoxLeft}>
                  <div className={styles.box135}>
                    <div className={styles.box136} />
                    <div className={styles.text130}>
                      <div>
                        <p>Marketing &amp; Print Material</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.text131}>
                    <div>
                      <p>I designed the sales material, including installation guides, project reference booklets and the company one-pager. They carry the brand into print and give the sales team something polished to hand over.</p>
                    </div>
                  </div>
                  <div className={styles.box137}>
                    <div className={styles.box138}>
                      <div className={styles.text132}>
                        <div>
                          <p>Print Design</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box139}>
                      <div className={styles.text133}>
                        <div>
                          <p>Layout</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.box140}>
                      <div className={styles.text134}>
                        <div>
                          <p>Sales Support</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.columns6Col2}>
                {/* Marketing Material: Box Right */}
                <div className={styles.marketingMaterialBoxRight}>
                  <div className={styles.image19}>
                    <Picture src="/images/again/18.jpg" alt="" aspectRatio={0.563} />
                  </div>
                  <div className={styles.image20}>
                    <Picture src="/images/again/19.jpg" alt="" aspectRatio={0.563} />
                  </div>
                  <div className={styles.image21}>
                    <Picture src="/images/again/20.jpg" alt="" aspectRatio={0.563} />
                  </div>
                  <div className={styles.image22}>
                    <Picture src="/images/again/21.jpg" alt="" aspectRatio={0.563} />
                  </div>
                  <div className={styles.image23}>
                    <Picture src="/images/again/22.jpg" alt="" aspectRatio={0.563} />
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
