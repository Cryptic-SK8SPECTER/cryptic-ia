import {
  MessageSquare,
  Sparkles,
  Grid3x3,
  Plus,
  Search,
  RotateCcw,
  MoreHorizontal,
  ChevronDown,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Logo from "./Logo";
interface ChatSidebarProps {
  isCollapsed: boolean;
}
export function ChatSidebar({ isCollapsed }: ChatSidebarProps) {
  const [showMore, setShowMore] = useState(false);
  const recentChats = [
    "Gerar imagem",
    "Editar foto eficiente",
    "Fazer um vídeo",
    "Criação de conteúdo",
    "Escrever código",
    "Escrever uma história",
  ];
  return (
    <aside
      className={cn(
        "flex flex-col border-r border-border bg-card transition-all duration-300",
        isCollapsed ? "w-0 overflow-hidden border-r-0" : "w-64"
      )}
    >
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="flex justify-center">
            <Logo className="w-20 h-14 rounded-full object-cover" />
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Search className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="p-3">
        <Button className="w-full justify-start gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="h-4 w-4" />
          Nova Conversa
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="px-3 space-y-1">
          <Button
            variant="ghost"
            className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground"
          >
            <Grid3x3 className="h-4 w-4" />
            Gerador de IA
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground"
          >
            <Sparkles className="h-4 w-4" />
            Explorar CRyptic
          </Button>
        </div>

        <div className="mt-6 px-3">
          <h3 className="text-xs font-semibold text-muted-foreground mb-2">
            Recentes
          </h3>
          <div className="space-y-1">
            {recentChats
              .slice(0, showMore ? recentChats.length : 6)
              .map((chat, index) => (
                <div
                  key={index}
                  className="group flex items-center justify-between px-3 py-2 rounded-lg hover:bg-muted cursor-pointer"
                >
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <MessageSquare className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <span className="text-sm truncate">{chat}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 opacity-0 group-hover:opacity-100"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              ))}
          </div>

          <Button
            variant="ghost"
            className="w-full justify-start gap-2 mt-2 text-muted-foreground"
            onClick={() => setShowMore(!showMore)}
          >
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform",
                showMore && "rotate-180"
              )}
            />
            Mais
          </Button>
        </div>
      </ScrollArea>

      <div className="p-3 border-t border-border">
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground"
        >
          <HelpCircle className="h-4 w-4" />
          Suporte
          <div className="ml-auto w-2 h-2 rounded-full bg-green-500"></div>
        </Button>
      </div>
    </aside>
  );
}
