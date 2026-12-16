import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import GarudaBrand from '../components/GarudaBrand';
import GarudaCollage from '../components/GarudaCollage';
import useGameStore from '../store/useGameStore';

export default function Auth() {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, signUp, resetPassword, updatePassword, recovering } = useAuth();
  const { darkMode } = useGameStore();

  const isLogin = mode === 'login' && !recovering;
  const isReset = mode === 'reset' && !recovering;
  const title = recovering ? 'Pilih kata sandi baru' : isReset ? 'Reset kata sandi' :
    isLogin ? 'Masuk ke akun Anda' : 'Buat akun baru';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    setLoading(true);
    try {
      const address = email.trim();
      const result = recovering ? await updatePassword(password) :
        isReset ? await resetPassword(address) :
        isLogin ? await signIn(address, password) : await signUp(address, password);
      if (result.error) throw result.error;
      if (isReset) setNotice('Jika alamat terdaftar, tautan reset akan dikirim. Periksa kotak masuk dan spam.');
      if (!recovering && mode === 'register' && !result.data.session) {
        setNotice('Periksa email untuk mengonfirmasi akun sebelum masuk.');
      }
    } catch (failure) {
      const messages = {
        invalid_credentials: 'Email atau kata sandi salah. Gunakan Lupa kata sandi jika perlu.',
        email_not_confirmed: 'Konfirmasi email terlebih dahulu. Periksa kotak masuk dan spam.',
        over_email_send_rate_limit: 'Terlalu banyak permintaan email. Tunggu sebentar sebelum mencoba lagi.',
      };
      setError(messages[failure.code] || (
        !failure.status || failure.status >= 500
          ? 'Layanan akun tidak dapat dihubungi. Coba lagi dalam beberapa saat.'
          : 'Permintaan belum berhasil. Periksa data yang diisi dan coba lagi.'
      ));
    } finally {
      setLoading(false);
    }
  };

  function changeMode(nextMode) {
    setMode(nextMode);
    setPassword('');
    setError('');
    setNotice('');
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <main className="garuda-site garuda-login">
        <header className="garuda-header"><div className="garuda-shell garuda-header-row"><GarudaBrand /></div></header>
        <div className="garuda-shell garuda-login-layout">
          <div className="garuda-login-art"><GarudaCollage /></div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="garuda-login-form"
        >
          <div className="mb-8">
            <h1 className="garuda-login-title">GrammarQuest</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              {title}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!recovering && <div>
              <label htmlFor="auth-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
              <input
                id="auth-email"
                autoComplete="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="email@contoh.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>}
            {!isReset && <div>
              <label htmlFor="auth-password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
              <input
                id="auth-password"
                autoComplete={isLogin ? "current-password" : "new-password"}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={isLogin ? undefined : 6}
                placeholder="Min. 6 karakter"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>}

            {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
            {notice && <p role="status" className="text-sm text-green-700 dark:text-green-400">{notice}</p>}

            <button
              type="submit"
              disabled={loading}
              className="garuda-primary w-full"
            >
              {loading ? '...' : recovering ? 'Simpan kata sandi' : isReset ? 'Kirim tautan reset' : isLogin ? 'Masuk' : 'Daftar'}
            </button>
          </form>

          {!recovering && <div className="text-center text-sm mt-6 space-y-3">
            <button disabled={loading} onClick={() => changeMode(isLogin ? 'register' : 'login')}
              className="text-green-700 dark:text-green-400 font-semibold hover:underline">
              {isLogin ? 'Daftar akun baru' : 'Kembali ke halaman masuk'}
            </button>
            {isLogin && <div>
              <button disabled={loading} onClick={() => changeMode('reset')}
                className="text-green-700 dark:text-green-400 font-semibold hover:underline">
                Lupa kata sandi?
              </button>
            </div>}
          </div>}
        </motion.div>
        </div>
      </main>
    </div>
  );
}
