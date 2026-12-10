import { createClient } from '@supabase/supabase-js'
import { sim } from './sim'

// ?sim swaps in an in-browser stand-in (for recording the walkthrough); everyone else talks to the real project
export const supabase = new URLSearchParams(location.search).has('sim')
  ? (sim as ReturnType<typeof createClient>)
  : createClient('https://cxpfcoqcxxoaaubojxox.supabase.co', 'sb_publishable_oVRu9cbCmCOwoW6vHP352A_gLl0tl7Q')
