import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Checkbox } from '@/components/ui/checkbox';
import { Heart, Plus, Edit, Trash2, LogOut, Upload, Save, X } from 'lucide-react';
import { Dog, Personalità, GoodWith } from '@shared/types';
import { nome_associazione } from '@/constant/global';
import Logo from '@/components/ui/logo';

// Initial dogs data - in a real app this would come from an API
const initialDogs: Dog[] = [
  {
    id: '1',
    name: 'Luna',
    breed: 'Labrador Mix',
    age: '2 anni',
    size: 'Media',
    gender: 'Femmina',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=500&q=80',
    description: 'Luna è una cagnolina dolce e affettuosa che ama giocare e stare in famiglia.',
    personality: [Personalità.Affettuoso, Personalità.Giocherellone],
    isVaccinated: true,
    isSterilized: true,
    goodWith: [GoodWith.Bambini, GoodWith.AltriCani]
  },
  {
    id: '2',
    name: 'Max',
    breed: 'Golden Retriever',
    age: '4 anni',
    size: 'Grande',
    gender: 'Maschio',
    image: 'https://images.unsplash.com/photo-1551717743-49959800b1f6?auto=format&fit=crop&w=500&q=80',
    description: 'Max è un cane tranquillo e molto intelligente, perfetto per famiglie con bambini.',
    personality: [Personalità.Calmo],
    isVaccinated: true,
    isSterilized: true,
    goodWith: [GoodWith.Bambini, GoodWith.AltriCani, GoodWith.Gatti]
  }
];

export default function Admin() {
  const [dogs, setDogs] = useState<Dog[]>(initialDogs);
  const [editingDog, setEditingDog] = useState<Dog | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [volunteer, setVolunteer] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication
    const authData = localStorage.getItem('volunteer_auth');
    if (!authData) {
      navigate('/login');
      return;
    }
    setVolunteer(JSON.parse(authData));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('volunteer_auth');
    navigate('/');
  };

  const handleDeleteDog = (dogId: string) => {
    if (window.confirm('Sei sicura di voler eliminare questo cane?')) {
      setDogs(dogs.filter(dog => dog.id !== dogId));
    }
  };

  const handleAddDog = (newDog: Omit<Dog, 'id'>) => {
    const dog: Dog = {
      ...newDog,
      id: Date.now().toString()
    };
    setDogs([...dogs, dog]);
    setIsAddDialogOpen(false);
  };

  const handleEditDog = (updatedDog: Dog) => {
    setDogs(dogs.map(dog => dog.id === updatedDog.id ? updatedDog : dog));
    setIsEditDialogOpen(false);
    setEditingDog(null);
  };

  if (!volunteer) {
    return <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="text-2xl">🔒</div>
        <p className="text-muted-foreground">Verificando accesso...</p>
      </div>
    </div>;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center space-x-2">
                <Logo />
                <span className="text-xl font-bold text-foreground">{nome_associazione}</span>
              </Link>
              <Badge variant="secondary">Pannello Volontarie</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">
                Ciao, {volunteer.name}
              </span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Esci
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Gestione Cani</h1>
            <p className="text-muted-foreground">
              Gestisci i cani disponibili per l'adozione
            </p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="h-4 w-4 mr-2" />
                Aggiungi Cane
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Aggiungi Nuovo Cane</DialogTitle>
                <DialogDescription>
                  Inserisci i dati del nuovo cane da aggiungere al database
                </DialogDescription>
              </DialogHeader>
              <DogForm onSubmit={handleAddDog} onCancel={() => setIsAddDialogOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Cani Totali
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{dogs.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Maschi
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {dogs.filter(dog => dog.gender === 'Maschio').length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Femmine
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {dogs.filter(dog => dog.gender === 'Femmina').length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Dogs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dogs.map((dog) => (
            <Card key={dog.id} className="overflow-hidden">
              <div className="aspect-[4/5] relative">
                <img 
                  src={dog.image} 
                  alt={dog.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge className="bg-white/90 text-foreground">
                    {dog.size}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4 space-y-3">
                <div>
                  <h3 className="font-bold text-lg">{dog.name}</h3>
                  <p className="text-muted-foreground text-sm">{dog.breed} • {dog.age}</p>
                </div>
                
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {dog.description}
                </p>

                <div className="flex flex-wrap gap-1">
                  {dog.personality.slice(0, 2).map((trait) => (
                    <Badge key={trait} variant="secondary" className="text-xs">
                      {trait}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2 pt-2">
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => {
                      setEditingDog(dog);
                      setIsEditDialogOpen(true);
                    }}
                    className="flex-1"
                  >
                    <Edit className="h-3 w-3 mr-1" />
                    Modifica
                  </Button>
                  <Button 
                    size="sm" 
                    variant="destructive"
                    onClick={() => handleDeleteDog(dog.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Modifica {editingDog?.name}</DialogTitle>
              <DialogDescription>
                Aggiorna i dati del cane
              </DialogDescription>
            </DialogHeader>
            {editingDog && (
              <DogForm 
                dog={editingDog}
                onSubmit={handleEditDog} 
                onCancel={() => {
                  setIsEditDialogOpen(false);
                  setEditingDog(null);
                }} 
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

// Dog Form Component
interface DogFormProps {
  dog?: Dog;
  onSubmit: (dog: Dog | Omit<Dog, 'id'>) => void;
  onCancel: () => void;
}

function DogForm({ dog, onSubmit, onCancel }: DogFormProps) {
  const [formData, setFormData] = useState({
    name: dog?.name || '',
    breed: dog?.breed || '',
    age: dog?.age || '',
    size: dog?.size || '',
    gender: dog?.gender || 'Femmina' as const,
    image: dog?.image || '',
    description: dog?.description || '',
    personality: dog?.personality || [] as Personalità[],
    isVaccinated: dog?.isVaccinated || false,
    isSterilized: dog?.isSterilized || false,
    goodWith: dog?.goodWith || [] as GoodWith[]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (dog) {
      onSubmit({ ...formData, id: dog.id });
    } else {
      onSubmit(formData);
    }
  };

  const togglePersonality = (trait: Personalità) => {
    setFormData(prev => ({
      ...prev,
      personality: prev.personality.includes(trait)
        ? prev.personality.filter(p => p !== trait)
        : [...prev.personality, trait]
    }));
  };

  const toggleGoodWith = (option: GoodWith) => {
    setFormData(prev => ({
      ...prev,
      goodWith: prev.goodWith.includes(option)
        ? prev.goodWith.filter(g => g !== option)
        : [...prev.goodWith, option]
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Nome</Label>
          <Input 
            id="name"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            required 
          />
        </div>
        <div>
          <Label htmlFor="breed">Razza</Label>
          <Input 
            id="breed"
            value={formData.breed}
            onChange={(e) => setFormData(prev => ({ ...prev, breed: e.target.value }))}
            required 
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label htmlFor="age">Età</Label>
          <Input 
            id="age"
            placeholder="es. 2 anni"
            value={formData.age}
            onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
            required 
          />
        </div>
        <div>
          <Label htmlFor="size">Taglia</Label>
          <Select value={formData.size} onValueChange={(value) => setFormData(prev => ({ ...prev, size: value }))}>
            <SelectTrigger>
              <SelectValue placeholder="Seleziona taglia" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Piccola">Piccola</SelectItem>
              <SelectItem value="Media">Media</SelectItem>
              <SelectItem value="Grande">Grande</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="gender">Sesso</Label>
          <Select value={formData.gender} onValueChange={(value: 'Femmina' | 'Maschio') => setFormData(prev => ({ ...prev, gender: value }))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Femmina">Femmina</SelectItem>
              <SelectItem value="Maschio">Maschio</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="image">URL Immagine</Label>
        <Input 
          id="image"
          type="url"
          placeholder="https://..."
          value={formData.image}
          onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
          required 
        />
      </div>

      <div>
        <Label htmlFor="description">Descrizione</Label>
        <Textarea 
          id="description"
          rows={3}
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          required 
        />
      </div>

      <div>
        <Label>Personalità</Label>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {Object.values(Personalità).map((trait) => (
            <div key={trait} className="flex items-center space-x-2">
              <Checkbox 
                id={`personality-${trait}`}
                checked={formData.personality.includes(trait)}
                onCheckedChange={() => togglePersonality(trait)}
              />
              <Label htmlFor={`personality-${trait}`} className="text-sm capitalize">
                {trait}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Label>Va d'accordo con</Label>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {Object.values(GoodWith).map((option) => (
            <div key={option} className="flex items-center space-x-2">
              <Checkbox 
                id={`goodwith-${option}`}
                checked={formData.goodWith.includes(option)}
                onCheckedChange={() => toggleGoodWith(option)}
              />
              <Label htmlFor={`goodwith-${option}`} className="text-sm">
                {option.replace('_', ' ')}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center space-x-2">
          <Checkbox 
            id="vaccinated"
            checked={formData.isVaccinated}
            onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isVaccinated: !!checked }))}
          />
          <Label htmlFor="vaccinated">Vaccinato</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox 
            id="sterilized"
            checked={formData.isSterilized}
            onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isSterilized: !!checked }))}
          />
          <Label htmlFor="sterilized">Sterilizzato</Label>
        </div>
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
          <Save className="h-4 w-4 mr-2" />
          {dog ? 'Aggiorna' : 'Aggiungi'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          <X className="h-4 w-4 mr-2" />
          Annulla
        </Button>
      </div>
    </form>
  );
}
