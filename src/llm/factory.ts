import { LLMConfig } from "./config";
import { BaseLLMProvider } from "./providers/base";
import { LLMProviderNotFoundError } from "./errors";

type ProviderConstructor<T extends LLMConfig = LLMConfig> = new (
  config: T
) => BaseLLMProvider<T>;

class LLMFactoryImpl {
  private providers = new Map<string, ProviderConstructor>();

  register<T extends LLMConfig>(
    name: string,
    providerClass: ProviderConstructor<T>
  ): void {
    this.providers.set(name.toLowerCase(), providerClass as unknown as ProviderConstructor);
  }

  create<T extends LLMConfig>(
    providerName: string,
    config: T
  ): BaseLLMProvider<T> {
    const key = providerName.toLowerCase();
    const ProviderClass = this.providers.get(key);

    if (!ProviderClass) {
      const available = Array.from(this.providers.keys()).join(", ");
      throw new LLMProviderNotFoundError(
        `Provider '${providerName}' not found. Available: ${available || "none"}`
      );
    }

    return new ProviderClass(config) as BaseLLMProvider<T>;
  }

  listProviders(): string[] {
    return Array.from(this.providers.keys());
  }

  isRegistered(name: string): boolean {
    return this.providers.has(name.toLowerCase());
  }

  reset(): void {
    this.providers.clear();
  }
}

export const LLMFactory = new LLMFactoryImpl();
