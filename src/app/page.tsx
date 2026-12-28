import type {Metadata} from 'next'
import {appConf} from '@/core/conf'
import {m} from '@/core/i18n'
import {Banner} from '@/sections/Banner/Banner'
import {Faq} from '@/sections/Faq/Faq'
import {Footer} from '@/sections/Footer/Footer'
import {Problems} from '@/sections/Problems/Problems'
import {Solution} from '@/sections/Solution/Solution'
import {Features} from '@/sections/Features/Features'
import {Design} from '@/sections/Design/Design'
import {Contact} from '@/sections/Contact/Contact'
import {DarkBackground} from '@/shared/DarkBackground'
import {Testimonials} from '@/sections/Testimonials/Testimonials'

const url = appConf.websiteUrl

export const metadata: Metadata = {
  title: m.home_.metaTitle,
  description: m.home_.metaDescription,
  alternates: {canonical: url},
  openGraph: {
    title: m.home_.metaTitle,
    description: m.home_.metaDescription,
    url,
    images: [`${appConf.websiteUrl}/ss3/ss-dashboard.png`],
  },
}

export default function Home() {
  return (
    <main>
      <Banner />
      <Problems />
      <Solution />
      <DarkBackground>
        <Testimonials />
        <Features />
      </DarkBackground>
      <Design />
      <Contact />
      <Faq />
      <Footer />
      {/*<Snackbar open={true} message="Our beta goes live in just a few days. 🚀" />*/}
    </main>
  )
}
