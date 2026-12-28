import {m} from '@/core/i18n'
import {Box} from '@mui/material'
import {Pulse} from '@/shared/Pulse'
import {BannerKey, revealKeyframes} from '@/sections/Banner/BannerKey'
import Upload from '@mui/icons-material/CloudDownloadOutlined'
import Settings from '@mui/icons-material/Settings'
import BarChart from '@mui/icons-material/BarChart'
import {ScrollDownButton} from '@/sections/Banner/ScrollDownButton'
import {BannerKeyLink2} from '@/sections/Banner/BannerArrow2'
import {BtnSignUp} from '@/shared/BtnSignUp'
import {BtnExplore} from '@/shared/BtnExplore'
import {ShortTestimonial} from '@/sections/Banner/ShortTestimonial'
import {Obj} from '@axanc/ts-utils'
import {AutoScroll} from '@/sections/Testimonials/AutoScroll'

export const Banner = () => {
  const testimonials = Obj.entries(m.testimonial.list)
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        height: '100vh',
        color: 'white',
        overflow: 'hidden',
        backgroundImage: 'url(/ss1.png)',
        backgroundPosition: '72% 66%',
        backgroundSize: '160% 160%',
        display: 'flex',
        // px: {xs: .5, sm: 2},
        // alignItems: 'center',
        ...revealKeyframes,
      }}
    >
      <Backdrop />
      <Box
        sx={{
          overflow: 'hidden',
          flex: '1',
          display: 'flex',
          flexDirection: 'column',
          // justifyContent: 'space-between',
          justifyContent: 'center',
          gap: {xs: 2, sm: 3},
          height: '100vh',
          // alignItems: 'space-between',
          position: 'relative',
          textAlign: 'center',
        }}
      >
        <Box
          component="h1"
          dangerouslySetInnerHTML={{__html: m.heroTitle1}}
          sx={{
            b: {
              color: '#90e6ff',
            },
            m: 0,
            textShadow: '0 1px 1px rgba(0, 0, 0, 0.35), 0 4px 12px rgba(0, 0, 0, 0.25)',
            fontWeight: '600',
            fontSize: {xs: '2.0rem', sm: '3rem', md: '3.2rem', lg: '3.4rem'},
            // mt: (headerHeight + 8) + 'px',
            lineHeight: '1.15',
          }}
        />
        <Box
          sx={{
            textWrap: 'balance',
            fontWeight: '300',
            mt: -1,
            fontSize: {xs: '1.2rem', sm: '1.4rem'},
          }}
        >
          <div dangerouslySetInnerHTML={{__html: m.heroTitleSub}}></div>
          {/*<Box sx={{opacity: .65}} dangerouslySetInnerHTML={{__html: m.heroProof}}></Box>*/}
        </Box>

        <Box>
          <AutoScroll
            direction="X"
            sx={{
              width: 'max-content',
            }}
          >
            {[...testimonials, ...testimonials].map(([name, {shortContent}], i) => (
              <ShortTestimonial sx={{width: 340}} index={i} key={i} name={name} content={`<b>${shortContent}</b>`} />
            ))}
          </AutoScroll>
        </Box>

        {/*<Chip />*/}

        <Box sx={{display: 'flex', alignItems: 'center', mt: 3, mb: -3, gap: 1, justifyContent: 'center'}}>
          <Pulse>
            <BtnSignUp size="large" />
          </Pulse>
          <Pulse>
            <BtnExplore size="large" />
          </Pulse>
        </Box>

        <Box
          sx={{
            position: 'absolute',
            bottom: 32,
            right: 0,
            left: 0,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <ScrollDownButton sx={{mb: {xs: 1, sm: 2}}} />
        </Box>
      </Box>
    </Box>
  )
}

export const Backdrop = () => {
  return (
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        flex: 1,
        textAlign: 'center',
        backdropFilter: 'blur(3.5px)',
        background: 'radial-gradient(80% 60% at 50% 20%, rgba(8,32,80,0.7) 0%, rgba(1,7,17,0.96) 70%)',
      }}
    />
  )
}

const Chip = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        // flexDirection: {xs: 'column', sm: 'row'},
        // gap: {xs: .5, sm: .5, md: 1},
      }}
    >
      <BannerKey icon={Upload}>{m.key1}</BannerKey>
      <BannerKeyLink2 />
      <BannerKey icon={Settings} textAnimationDelay={10}>
        {m.key2}
      </BannerKey>
      <BannerKeyLink2 />
      <BannerKey icon={BarChart} textAnimationDelay={20}>
        {m.key3}
      </BannerKey>
    </Box>
  )
}
