import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Heart, ArrowLeft, AlertCircle } from 'lucide-react';
import { nome_associazione } from '@/constant/global';
import Logo from '@/components/ui/logo';

// Simple auth simulation - in a real app this would be handled by a proper auth service
const VOLUNTEER_CREDENTIALS = {
  'volontaria@amici4zampe.it': 'volontaria123',
  'admin@amici4zampe.it': 'admin123'
};

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check credentials
    if (VOLUNTEER_CREDENTIALS[email as keyof typeof VOLUNTEER_CREDENTIALS] === password) {
      // Store auth info in localStorage (in a real app, use proper auth tokens)
      localStorage.setItem('volunteer_auth', JSON.stringify({
        email,
        name: email.includes('admin') ? 'Amministratore' : 'Volontaria',
        role: email.includes('admin') ? 'admin' : 'volunteer'
      }));
      
      navigate('/admin');
    } else {
      setError('Email o password non corretti');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="h-5 w-5" />
                <span>Torna alla home</span>
              </Link>
            </div>
            <div className="flex items-center space-x-2">
              <Logo/>
              <span className="text-xl font-bold text-foreground">{nome_associazione}</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex items-center justify-center py-20 px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-foreground">
              Accesso Volontarie
            </CardTitle>
            <CardDescription>
              Accedi per gestire i dati dei cani in adozione
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="volontaria@amici4zampe.it"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Inserisci la password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90"
                disabled={loading}
              >
                {loading ? 'Accesso in corso...' : 'Accedi'}
              </Button>
            </form>

            <div className="mt-6 p-4 bg-muted/30 rounded-lg">
              <h4 className="font-semibold text-sm mb-2">Credenziali di test:</h4>
              <div className="text-xs space-y-1 text-muted-foreground">
                <p><strong>Volontaria:</strong> volontaria@amici4zampe.it / volontaria123</p>
                <p><strong>Admin:</strong> admin@amici4zampe.it / admin123</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
