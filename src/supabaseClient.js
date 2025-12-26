
import { createClient } from '@supabase/supabase-js'

// Bu adresleri birazdan alacağımız 'Anahtarlar' ile dolduracağız.
// Şimdilik boş durabilirler, uygulama crash olmasın diye güvenli kontrol ekledim.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

let supabase;

if (supabaseUrl && supabaseAnonKey) {
    supabase = createClient(supabaseUrl, supabaseAnonKey)
} else {
    // Henüz anahtarlar yoksa dummy (boş) bir client döndür, uygulama patlamasın.
    console.warn("Supabase anahtarları eksik! Henüz backend'e bağlanılmadı.")
    supabase = {
        auth: {
            getUser: () => Promise.resolve({ data: { user: null }, error: null }),
            getSession: () => Promise.resolve({ data: { session: null }, error: null }),
            signInWithPassword: () => Promise.resolve({ error: { message: "Supabase henüz kurulu değil." } }),
            signUp: () => Promise.resolve({ error: { message: "Supabase henüz kurulu değil." } }),
            signOut: () => Promise.resolve({ error: null }),
            onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => { } } } })
        },
        from: () => ({
            select: () => ({ eq: () => ({ single: () => Promise.resolve({ data: null, error: null }) }) }),
            insert: () => ({ select: () => ({ single: () => Promise.resolve({ data: null, error: null }) }) }),
            update: () => ({ eq: () => ({ select: () => ({ single: () => Promise.resolve({ data: null, error: null }) }) }) })
        })
    }
}

export { supabase }
