import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from './Button';

export function BackButton() {
  const navigate = useNavigate();

  return (
    <Button 
      variant="secondary" 
      onClick={() => navigate(-1)}
      className="gap-2 mb-8"
    >
      <ArrowLeft className="w-5 h-5" />
      Back
    </Button>
  );
}
