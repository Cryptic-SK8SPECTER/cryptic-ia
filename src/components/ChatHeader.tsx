import { Button } from "@/components/ui/button";
import { Menu, Zap, Moon, Share2, ChevronDown, Settings, LogOut } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface ChatHeaderProps {
  onToggleSidebar: () => void;
}

export function ChatHeader({ onToggleSidebar }: ChatHeaderProps) {
  const [webhookUrl, setWebhookUrl] = useState(localStorage.getItem('n8n_webhook_url') || "");
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSaveWebhook = () => {
    localStorage.setItem('n8n_webhook_url', webhookUrl);
    toast({
      title: "Configuração salva",
      description: "URL do webhook n8n foi salva com sucesso.",
    });
    setIsOpen(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({
      title: "Logout realizado",
      description: "Você saiu da sua conta.",
    });
    navigate("/auth");
  };

  return (
    <header className="flex items-center justify-between px-4 h-14 border-b border-border bg-card">
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggleSidebar}
        className="lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="flex items-center gap-2 ml-auto">
        <Button variant="ghost" className="gap-2 text-sm">
          <Zap className="h-4 w-4 text-primary" />
          <span className="hidden sm:inline">Melhorar</span>
          <ChevronDown className="h-3 w-3" />
        </Button>
        <div className="text-xs text-muted-foreground hidden sm:block">2.1v Flash</div>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" title="Configurar n8n">
              <Settings className="h-5 w-5" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Configurar Integração n8n</DialogTitle>
              <DialogDescription>
                Insira a URL do webhook do seu fluxo n8n para enviar mensagens do chat.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="webhook">URL do Webhook n8n</Label>
                <Input
                  id="webhook"
                  placeholder="https://seu-n8n.app/webhook/..."
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                />
              </div>
              <Button onClick={handleSaveWebhook} className="w-full">
                Salvar Configuração
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Button variant="ghost" size="icon">
          <Moon className="h-5 w-5" />
        </Button>
        
        <Button variant="outline" className="gap-2">
          <Share2 className="h-4 w-4" />
          <span className="hidden sm:inline">Compartilhar</span>
        </Button>

        <Button variant="ghost" size="icon" onClick={handleLogout} title="Sair">
          <LogOut className="h-5 w-5" />
        </Button>
        
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-primary text-primary-foreground text-xs">
            U
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
