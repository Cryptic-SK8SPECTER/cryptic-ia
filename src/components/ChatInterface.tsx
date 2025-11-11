import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FeatureButton } from "./FeatureButton";
import {
  Image,
  Video,
  Music,
  ImagePlus,
  GraduationCap,
  Lightbulb,
  Code,
  PenTool,
  FileText,
  Brain,
  Search as SearchIcon,
  Sparkles,
  Mic,
  Paperclip,
  ArrowUp,
  Bot,
  User,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import Logo from "./Logo";

interface ChatMessage {
  id: string;
  content: string;
  role: "user" | "assistant";
  timestamp: Date;
}

export function ChatInterface() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const { toast } = useToast();
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: message.trim(),
      role: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setIsTyping(true);

    const webhookUrl =
      "https://crypticsk8specter.app.n8n.cloud/webhook-test/gemini-qa";

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage.content,
          timestamp: userMessage.timestamp.toISOString(),
          source: "CRyptic",
        }),
      });

      let data: any = null;
      // Try parsing as JSON, otherwise fall back to text
      try {
        data = await response.json();
      } catch (jsonErr) {
        try {
          const text = await response.text();
          data = text;
        } catch (textErr) {
          data = null;
        }
      }

      console.log("n8n fetch response:", response);
      console.log("n8n parsed data:", data);

      // Try to extract a human-readable string from common fields returned by n8n
      const extractString = (d: any): string | null => {
        if (d == null) return null;
        if (typeof d === "string") return d;
        if (typeof d === "number" || typeof d === "boolean") return String(d);

        // If it's an array, try to extract from the first meaningful element
        if (Array.isArray(d) && d.length > 0) {
          const first = d[0];
          const fromFirst = extractString(first);
          if (fromFirst) return fromFirst;
        }

        // Common fields (including 'answer')
        const candidates = [
          d.answer,
          d.response,
          d.message,
          d.body,
          d.text,
          d.result,
          d.output,
          d.data,
        ];

        for (const c of candidates) {
          if (typeof c === "string" && c.trim()) return c;
          if (typeof c === "number" || typeof c === "boolean") return String(c);
          if (typeof c === "object" && c !== null) {
            // Try nested common fields recursively
            const nested = extractString(c);
            if (nested) return nested;
          }
        }

        // If it's an object with keys, try to stringify a small part for debugging
        try {
          const s = JSON.stringify(d);
          return s && s !== "{}" ? s : null;
        } catch (_e) {
          return null;
        }
      };

      const extracted = extractString(data);
      const assistantContent =
        extracted ||
        (response && !response.ok
          ? `Erro: ${response.status} ${response.statusText}`
          : "Desculpe, não consegui processar sua mensagem.");

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: assistantContent,
        role: "assistant",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Erro ao enviar para n8n:", error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: "Desculpe, ocorreu um erro ao processar sua mensagem.",
        role: "assistant",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleVoiceInput = () => {
    if (
      !("webkitSpeechRecognition" in window) &&
      !("SpeechRecognition" in window)
    ) {
      toast({
        title: "Não suportado",
        description: "Seu navegador não suporta reconhecimento de voz",
        variant: "destructive",
      });
      return;
    }

    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
      return;
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.lang = "pt-BR";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsRecording(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setMessage((prev) => prev + (prev ? " " : "") + transcript);
    };

    recognition.onerror = (event: any) => {
      console.error("Erro no reconhecimento de voz:", event.error);
      setIsRecording(false);
      toast({
        title: "Erro",
        description: "Erro ao capturar áudio",
        variant: "destructive",
      });
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const features = [
    {
      icon: Image,
      label: "Gerador de Imagens",
      color: "blue" as const,
    },
    {
      icon: Video,
      label: "Gerador de Vídeos",
      color: "pink" as const,
    },
    {
      icon: Music,
      label: "Gerador de Áudio",
      color: "orange" as const,
    },
    {
      icon: ImagePlus,
      label: "Editor de Fotos",
      color: "yellow" as const,
    },
    {
      icon: GraduationCap,
      label: "Feedback Educacional",
      color: "green" as const,
    },
    {
      icon: Lightbulb,
      label: "Obter Conselhos",
      color: "orange" as const,
    },
    {
      icon: Code,
      label: "Gerador de Código",
      color: "green" as const,
    },
    {
      icon: PenTool,
      label: "Ajude-me a escrever",
      color: "blue" as const,
    },
    {
      icon: FileText,
      label: "Resumir texto",
      color: "orange" as const,
    },
    {
      icon: Brain,
      label: "Resolução de problemas",
      color: "purple" as const,
    },
  ];
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 flex flex-col w-full max-w-3xl mx-auto px-4">
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center space-y-8 py-8">
            {/* Welcome Message */}
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <Logo className="w-40 h-24 rounded-full object-cover" />
              </div>
              <p className="text-muted-foreground text-lg">
                Como posso facilitar as coisas para você?
              </p>
            </div>

            {/* Feature Buttons */}
            <div className="flex flex-wrap gap-2 justify-center max-w-2xl">
              {features.map((feature, index) => (
                <FeatureButton
                  key={index}
                  icon={feature.icon}
                  label={feature.label}
                  color={feature.color}
                />
              ))}
            </div>
          </div>
        ) : (
          <ScrollArea className="flex-1 py-8" ref={scrollRef}>
            <div className="space-y-6">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                      <Bot className="w-5 h-5 text-primary-foreground" />
                    </div>
                  )}
                  <div
                    className={`rounded-2xl px-4 py-3 max-w-[80%] ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap break-words">
                      {msg.content}
                    </p>
                  </div>
                  {msg.role === "user" && (
                    <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                    <Bot className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div className="rounded-2xl px-4 py-3 bg-muted">
                    <div className="flex gap-1">
                      <span
                        className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                        style={{ animationDelay: "0ms" }}
                      ></span>
                      <span
                        className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                        style={{ animationDelay: "150ms" }}
                      ></span>
                      <span
                        className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                        style={{ animationDelay: "300ms" }}
                      ></span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        )}

        {/* Message Input */}
        <div className="pb-4 space-y-4">
          <div className="relative bg-card border border-border rounded-3xl p-4 shadow-sm">
            <Textarea
              placeholder="Mensagem para CRyptic..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              className="min-h-[80px] resize-none border-0 p-0 focus-visible:ring-0 text-base bg-transparent"
            />

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2 rounded-full text-muted-foreground"
                >
                  <SearchIcon className="h-4 w-4" />
                  Pesquisar
                </Button>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 rounded-full"
                  onClick={handleVoiceInput}
                >
                  <Mic
                    className={`h-4 w-4 ${
                      isRecording ? "text-red-500 animate-pulse" : ""
                    }`}
                  />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 rounded-full"
                >
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  className="h-9 w-9 rounded-full bg-primary hover:bg-primary/90"
                  disabled={!message.trim()}
                  onClick={handleSendMessage}
                >
                  <ArrowUp className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
