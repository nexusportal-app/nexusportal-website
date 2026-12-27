import type {MetadataRoute} from 'next'
import {appConf} from '@/core/conf'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {userAgent: '*', allow: '/'},
    sitemap: `${appConf.websiteUrl}/sitemap.xml`,
  }
}
