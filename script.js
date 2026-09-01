public class GuiaAgua {

    public static void main(String[] args) {
        System.out.println("==================================================");
        System.out.println("    GUIA DE ECONOMIA E REUTILIZAÇÃO DE ÁGUA      ");
        System.out.println("==================================================\n");

        exibirDicasEconomia();
        exibirTabelaReutilizacao();
        exibirAlertas();
    }

    private static void exibirDicasEconomia() {
        System.out.println("--- 1. DICAS PARA ECONOMIZAR ÁGUA ---");
        String[] dicas = {
            "Banho rápido: Reduza o tempo para 5 minutos e feche a torneira ao se ensaboar.",
            "Torneiras fechadas: Desligue enquanto escova os dentes ou ensaboa a louça.",
            "Vazamentos: Conserte goteiras rapidamente para evitar grandes perdas.",
            "Carga máxima: Ligue máquinas de lavar louça ou roupa apenas quando cheias.",
            "Redutores de vazão: Instale arejadores nas torneiras para economizar fluxo."
        };

        for (int i = 0; i < dicas.length; i++) {
            System.out.println((i + 1) + ". " + dicas[i]);
        }
        System.out.println();
    }

    private static void exibirTabelaReutilizacao() {
        System.out.println("--- 2. COMO REUTILIZAR A ÁGUA ---");
        System.out.printf("%-20s | %-35s | %-40s%n", "ORIGEM", "COMO COLETAR", "USO RECOMENDADO");
        System.out.println("---------------------------------------------------------------------------------------------------");
        
        String[][] dados = {
            {"Máquina de Lavar", "Coletar enxágue em baldes/tambores", "Lavar quintal, garagem e descarga"},
            {"Água da Chuva", "Usar baldes ou cisternas no telhado", "Regar plantas, lavar carros e áreas externas"},
            {"Água do Banho", "Colocar balde no box antes de esquentar", "Usar na descarga ou lavar piso do banheiro"},
            {"Cozimento", "Reservar água de vegetais/ovos (fria)", "Regar plantas (rica em nutrientes)"}
        };

        for (String[] linha : dados) {
            System.out.printf("%-20s | %-35s | %-40s%n", linha[0], linha[1], linha[2]);
        }
        System.out.println();
    }

    private static void exibirAlertas() {
        System.out.println("--- 3. CUIDADOS IMPORTANTES ---");
        System.out.println("[!] Aedes aegypti: Mantenha todos os recipientes de água tampados para evitar a dengue.");
        System.out.println("[!] Consumo Restrito: A água reutilizada NÃO deve ser consumida para beber, cozinhar ou dar a animais.");
        System.out.println("==================================================");
    }
}
