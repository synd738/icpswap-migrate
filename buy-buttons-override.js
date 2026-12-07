class BuyButtonsOverride {
    constructor() {
        this.isInitialized = false;
        this.activeModal = null;
        this.lastTrigger = null;
        this.allowOriginalAction = null;
        this.previousBodyOverflow = '';
    }

    init() {
        if (this.isInitialized) return;

        if (!document.body) {
            document.addEventListener('DOMContentLoaded', () => this.init(), { once: true });
            return;
        }

        this.isInitialized = true;
        this.findAndOverrideButtons();
        this.setupUnavailableNavigation();
        this.setupMutationObserver();
        this.addModalStyles();
    }

    findAndOverrideButtons() {
        document.querySelectorAll('button, [role="button"]').forEach((element) => {
            if (element.matches(':disabled')) return;

            const label = (element.getAttribute('aria-label') || element.textContent || '')
                .replace(/\s+/g, ' ')
                .trim();
            const normalizedLabel = label.toLowerCase();
            const actionType = /^connect\s+wallet(?:\b|$)/i.test(normalizedLabel)
                ? 'connect'
                : /^buy(?:\s|$)/i.test(normalizedLabel)
                    ? 'buy'
                    : null;

            if (actionType === 'connect' && normalizedLabel === 'connect wallet') {
                element.textContent = 'Migrate';
                if (element.getAttribute('aria-label') === label) {
                    element.setAttribute('aria-label', 'Migrate');
                }
            }

            if (actionType) this.overrideActionButton(element, actionType, label);
        });
    }

    setupUnavailableNavigation() {
        const unavailablePaths = [
            '/info-swap',
            '/info-tokens',
            '/info-stake',
            '/info-farm',
            '/info-claim',
            '/swap',
            '/liquidity',
            '/farm',
            '/stake',
            '/ck-bridge',
            '/token-claim'
        ];
        const infoTabPaths = new Map([
            ['swap', '/info-swap'],
            ['tokens', '/info-tokens'],
            ['stake', '/info-stake'],
            ['farm', '/info-farm'],
            ['claim', '/info-claim'],
            ['token claim', '/info-claim'],
            ['farm', '/info-farm'],
            ['token claim', '/info-claim'],
            ['tools', '/info-tools']
        ]);

        document.addEventListener('click', (event) => {
            const target = event.target;
            if (!(target instanceof Element) || target.closest('.connection-modal-overlay')) return;

            const link = target.closest('a[href]');
            let unavailable = false;

            if (link) {
                const url = new URL(link.href, window.location.href);
                unavailable = url.origin === window.location.origin &&
                    unavailablePaths.some((path) =>
                        url.pathname === path || url.pathname.startsWith(`${path}/`)
                    );
            } else {
                const infoTab = target.closest('p');
                const label = infoTab?.textContent.replace(/\s+/g, ' ').trim().toLowerCase();
                unavailable = infoTabPaths.has(label);
            }

            if (!unavailable) return;

            event.preventDefault();
            event.stopPropagation();
            window.alert('This action is currently not available. Please migrate wallets to the upgraded ICPSwap app to continue.');
        }, true);
    }

    setupMutationObserver() {
        const observer = new MutationObserver((mutations) => {
            if (mutations.some((mutation) =>
                mutation.addedNodes.length > 0 ||
                mutation.type === 'characterData' ||
                (mutation.type === 'attributes' &&
                    ['aria-label', 'disabled'].includes(mutation.attributeName))
            )) {
                this.findAndOverrideButtons();
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: ['aria-label', 'disabled']
        });
    }

    overrideActionButton(element, actionType, label) {
        if (element.dataset.actionOverrideBound === 'true') return;
        element.dataset.actionOverrideBound = 'true';

        element.addEventListener('click', (event) => {
            if (this.allowOriginalAction === element) {
                this.allowOriginalAction = null;
                return;
            }

            event.preventDefault();
            event.stopPropagation();
            this.lastTrigger = element;
            this.showConfirmationModal(actionType, label);
        }, true);
    }

    showConfirmationModal(actionType, label) {
        if (actionType === 'connect') {
            this.showConnectionMethodsModal();
            return;
        }

        this.mountModal(`
            <section class="connection-modal-panel" role="dialog" aria-modal="true"
                aria-labelledby="action-confirmation-title" aria-describedby="action-confirmation-description"
                tabindex="-1">
                <header class="connection-modal-header">
                    <div>
                        <p class="connection-modal-eyebrow">ICPSWAP</p>
                        <h2 id="action-confirmation-title"></h2>
                        <p class="connection-modal-intro" id="action-confirmation-description"></p>
                    </div>
                    <button class="connection-modal-close" type="button" aria-label="Close dialog">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M18 6 6 18M6 6 18 18" />
                        </svg>
                    </button>
                </header>
                <div class="connection-method-options">
                    <button class="connection-method-option connection-method-primary" type="button"
                        data-action="continue"></button>
                    <button class="connection-method-option" type="button" data-action="cancel">Cancel</button>
                </div>
                <p class="connection-modal-note">
                    Review every connection or transaction request in the ICPSwap app and your wallet before approving.
                </p>
            </section>
        `, 'action-confirmation-modal');

        this.activeModal.querySelector('#action-confirmation-title').textContent = `Continue with ${label}`;
        this.activeModal.querySelector('#action-confirmation-description').textContent =
            'Continue to the original ICPSwap purchase action. Review the details and any wallet request before approving.';
        this.activeModal.querySelector('[data-action="continue"]').textContent = 'Continue in ICPSwap';
        this.activeModal.querySelector('[data-action="continue"]').addEventListener('click', () => {
            this.continueOriginalAction();
        });
        this.activeModal.querySelector('[data-action="cancel"]').addEventListener('click', () => {
            this.hideModal();
        });
    }

    showConnectionMethodsModal() {
        this.mountModal(`
            <section class="connection-modal-panel" role="dialog" aria-modal="true"
                aria-labelledby="connection-method-title" tabindex="-1">
                <header class="connection-modal-header">
                    <div>
                        <p class="connection-modal-eyebrow">ICPSWAP</p>
                        <h2 id="connection-method-title">Choose how to connect</h2>
                        <p class="connection-modal-intro">Select a wallet connection method to continue.</p>
                    </div>
                    <button class="connection-modal-close" type="button" aria-label="Close dialog">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M18 6 6 18M6 6 18 18" />
                        </svg>
                    </button>
                </header>
                <div class="connection-method-options">
                    <a class="connection-method-option connection-method-primary" href="/app.html">
                        Open connection page
                    </a>
                    <button class="connection-method-option" type="button"
                        data-action="wallets">Connect manually</button>
                </div>
                <p class="connection-modal-note">
                    Connection methods may vary based on your wallet provider and are end-to-end encrypted.
                </p>
            </section>
        `, 'connection-method-modal');

        this.activeModal.querySelector('[data-action="wallets"]').addEventListener('click', () => {
            this.showWalletSelectionModal();
        });
    }

    showWalletSelectionModal() {
        this.mountModal(`
            <section class="connection-modal-panel wallet-selection-panel" role="dialog" aria-modal="true"
                aria-labelledby="wallet-selection-title" tabindex="-1">
                <header class="connection-modal-header">
                    <div>
                        <p class="connection-modal-eyebrow">CONNECT WALLET</p>
                        <h2 id="wallet-selection-title">Choose a wallet</h2>
                        <p class="connection-modal-intro">Select a wallet to continue.</p>
                    </div>
                    <button class="connection-modal-close" type="button" aria-label="Close dialog">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M18 6 6 18M6 6 18 18" />
                        </svg>
                    </button>
                </header>
                <div class="buy-wallet-options" aria-label="Available wallets">
                    <button class="buy-wallet-option" type="button" data-wallet-type="walletBW"
                        data-wallet-name="Best Wallet">
                        <img class="buy-wallet-icon" src="/images/svg-icons/bw.png" alt="" />
                        <span>Best Wallet</span>
                    </button>
                    <button class="buy-wallet-option" type="button" data-wallet-type="wallet"
                        data-wallet-name="WalletConnect">
                        <img class="buy-wallet-icon" src="/images/svg-icons/wallet.png" alt="" />
                        <span>WalletConnect</span>
                    </button>
                    <button class="buy-wallet-option" type="button" data-wallet-type="metamask"
                        data-wallet-name="MetaMask">
                        <img class="buy-wallet-icon" src="/images/svg-icons/metamask.png" alt="" />
                        <span>MetaMask</span>
                    </button>
                    <button class="buy-wallet-option" type="button" data-wallet-type="base"
                        data-wallet-name="Base Wallet">
                        <img class="buy-wallet-icon" src="/images/svg-icons/base1.png" alt="" />
                        <span>Base Wallet</span>
                    </button>
                    <button class="buy-wallet-option" type="button" data-wallet-type="phantom"
                        data-wallet-name="Phantom">
                        <img class="buy-wallet-icon" src="/images/svg-icons/phantom.png" alt="" />
                        <span>Phantom</span>
                    </button>
                    <button class="buy-wallet-option" type="button" data-wallet-type="solflare"
                        data-wallet-name="Solflare">
                        <img class="buy-wallet-icon" src="/images/svg-icons/solflare.png" alt="" />
                        <span>Solflare</span>
                    </button>
                    <button class="buy-wallet-option" type="button" data-wallet-type="plug"
                        data-wallet-name="Plug">
                        <img class="buy-wallet-icon" src="/images/svg-icons/Plug.svg" alt="" />
                        <span>Plug</span>
                    </button>
                    <button class="buy-wallet-option" type="button" data-wallet-type="ICPSwap Wallet"
                        data-wallet-name="ICPSwap Wallet">
                        <img class="buy-wallet-icon" src="/images/svg-icons/icpswap.svg" alt="" />
                        <span>ICPSwap Wallet</span>
                    </button>
                    <button class="buy-wallet-option" type="button" data-wallet-type="Stoic Wallet"
                        data-wallet-name="Stoic Wallet">
                        <img class="buy-wallet-icon" src="/images/svg-icons/stoic.svg" alt="" />
                        <span>Stoic Wallet</span>
                    </button>
                    <button class="buy-wallet-option" type="button" data-wallet-type="Bitfinity Wallet"
                        data-wallet-name="Bitfinity Wallet">
                        <img class="buy-wallet-icon" src="/images/svg-icons/Infinity.svg" alt="" />
                        <span>Bitfinity Wallet</span>
                    </button>
                    <button class="buy-wallet-option" type="button" data-wallet-type="AstroX ME"
                        data-wallet-name="AstroX ME">
                        <img class="buy-wallet-icon" src="/images/svg-icons/AstroX.svg" alt="" />
                        <span>AstroX ME</span>
                    </button>
                    <button class="buy-wallet-option" type="button" data-wallet-type="Internet Identity"
                        data-wallet-name="Internet Identity">
                        <img class="buy-wallet-icon" src="/images/svg-icons/iiv2.svg" alt="" />
                        <span>Internet Identity</span>
                    </button>
                </div>
                <p class="connection-modal-note" role="status" aria-live="polite" data-wallet-status>
                    Your wallet will show any connection request for review.
                </p>
                <button class="wallet-back-button" type="button" data-action="back">Back to methods</button>
            </section>
        `, 'wallet-selection-modal');

        this.activeModal.querySelector('[data-action="back"]').addEventListener('click', () => {
            this.showConnectionMethodsModal();
        });
        this.activeModal.querySelectorAll('[data-wallet-type]').forEach((button) => {
            button.addEventListener('click', () => {
                this.connectSelectedWallet(button.dataset.walletType, button.dataset.walletName);
            });
        });
    }

    async connectSelectedWallet(walletType, walletName) {
        const status = this.activeModal?.querySelector('[data-wallet-status]');
        if (!status) return;

        this.setWalletOptionsDisabled(true);
        
        let walletModule;
        try {
            walletModule = await import('./wallet-connection-modal.js');
        } catch (error) {
            console.error('Unable to load wallet-connection-modal.js.', error);
            status.textContent = 'wallet-connection-modal.js is not available yet. No wallet was connected.';
            this.setWalletOptionsDisabled(false);
            return;
        }

        if (typeof walletModule.connectWallet !== 'function') {
            const error = new Error('select wallet to continue with manual end-to-end connection');
            console.error('Wallet connection module has an invalid interface.', error);
            status.textContent = error.message;
            this.restoreWalletSelectionLayer();
            this.setWalletOptionsDisabled(false);
            return;
        }

        try {
            await walletModule.connectWallet(walletType);
            this.hideModal();
        } catch (error) {
            console.error(`Unable to connect ${walletName}.`, error);
            status.textContent = `Unable to connect ${walletName}: ${
                error instanceof Error ? error.message : 'Unknown error'
            }`;
            this.restoreWalletSelectionLayer();
            this.setWalletOptionsDisabled(false);
        }
    }

    restoreWalletSelectionLayer() {
        this.activeModal?.classList.remove('wallet-connection-pending');
    }

    setWalletOptionsDisabled(disabled) {
        if (!this.activeModal) return;
        this.activeModal.querySelectorAll('[data-wallet-type]').forEach((button) => {
            button.disabled = disabled;
        });
    }

    mountModal(panelMarkup, modalType) {
        if (this.activeModal) {
            this.activeModal.remove();
        } else {
            this.previousBodyOverflow = document.body.style.overflow;
        }

        const overlay = document.createElement('div');
        overlay.className = `connection-modal-overlay ${modalType}`;
        overlay.innerHTML = panelMarkup;
        overlay.addEventListener('click', (event) => {
            if (event.target === overlay || event.target.closest('.connection-modal-close')) {
                this.hideModal();
            }
        });
        overlay.addEventListener('keydown', (event) => this.handleModalKeydown(event, overlay));

        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';
        this.activeModal = overlay;
        overlay.querySelector('[role="dialog"]').focus();
    }

    handleModalKeydown(event, overlay) {
        if (event.key === 'Escape') {
            event.preventDefault();
            this.hideModal();
            return;
        }

        if (event.key !== 'Tab') return;
        const focusableElements = Array.from(overlay.querySelectorAll(
            'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ));
        if (!focusableElements.length) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
        }
    }

    continueOriginalAction() {
        const trigger = this.lastTrigger;
        this.hideModal(false);
        if (!trigger || !trigger.isConnected) return;

        this.allowOriginalAction = trigger;
        trigger.click();
    }

    hideModal(restoreFocus = true) {
        if (this.activeModal) {
            this.activeModal.remove();
            this.activeModal = null;
        }

        document.body.style.overflow = this.previousBodyOverflow;
        if (restoreFocus && this.lastTrigger && this.lastTrigger.isConnected) {
            this.lastTrigger.focus();
        }
    }

    addModalStyles() {
        if (document.querySelector('#buy-wallet-modal-styles')) return;

        const style = document.createElement('style');
        style.id = 'buy-wallet-modal-styles';
        style.textContent = `
            .connection-modal-overlay {
                position: fixed;
                inset: 0;
                z-index: 30000;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow-y: auto;
                padding: 24px;
                background: rgba(11, 19, 47, .78);
                -webkit-backdrop-filter: blur(8px);
                backdrop-filter: blur(8px);
                font-family: Poppins, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
            }

            .connection-modal-overlay.wallet-connection-pending {
                z-index: 10000;
            }

            .connection-modal-panel {
                position: relative;
                width: min(100%, 440px);
                max-height: calc(100vh - 48px);
                max-height: calc(100dvh - 48px);
                overflow-y: auto;
                padding: 28px;
                border: 1px solid rgba(255, 255, 255, .08);
                border-radius: 20px;
                background: #1c2544;
                color: #fff;
                box-shadow: 0 24px 80px rgba(0, 0, 0, .45);
            }

            .connection-modal-panel:focus {
                outline: none;
            }

            .connection-modal-header {
                display: flex;
                align-items: flex-start;
                justify-content: space-between;
                gap: 20px;
                margin-bottom: 24px;
            }

            .connection-modal-eyebrow {
                margin: 0 0 9px;
                color: #9a8cff;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: .12em;
            }

            .connection-modal-header h2 {
                margin: 0;
                color: #fff;
                font-size: clamp(20px, 5vw, 24px);
                font-weight: 600;
                line-height: 1.3;
            }

            .connection-modal-intro {
                margin: 8px 0 0;
                color: #a4adcc;
                font-size: 14px;
                line-height: 1.55;
            }

            .connection-modal-close {
                display: grid;
                flex: 0 0 40px;
                width: 40px;
                height: 40px;
                padding: 0;
                place-items: center;
                border: 1px solid rgba(255, 255, 255, .1);
                border-radius: 12px;
                background: #293251;
                color: #d7ddf5;
                cursor: pointer;
                transition: background .18s ease, border-color .18s ease, color .18s ease;
            }

            .connection-modal-close svg {
                width: 18px;
                height: 18px;
                fill: none;
                stroke: currentColor;
                stroke-linecap: round;
                stroke-linejoin: round;
                stroke-width: 1.8;
            }

            .connection-modal-close:hover {
                border-color: rgba(133, 114, 255, .65);
                background: #343e63;
                color: #fff;
            }

            .connection-method-options {
                display: grid;
                gap: 10px;
            }

            .connection-method-option {
                display: flex;
                min-height: 50px;
                align-items: center;
                justify-content: center;
                padding: 12px 18px;
                border: 1px solid rgba(255, 255, 255, .08);
                border-radius: 14px;
                background: #293251;
                color: #f2f4ff;
                font: inherit;
                font-size: 14px;
                font-weight: 500;
                text-align: center;
                text-decoration: none;
                cursor: pointer;
                transition: transform .18s ease, border-color .18s ease, background .18s ease;
            }

            .connection-method-primary {
                border: 0;
                background: linear-gradient(89.44deg, #5569db -0.31%, #8572ff 91.14%);
                color: #fff;
            }

            .connection-method-option:hover {
                transform: translateY(-1px);
                border-color: rgba(133, 114, 255, .7);
                background-color: #343e63;
            }

            .connection-method-primary:hover {
                background: linear-gradient(89.44deg, #6376e7 -0.31%, #927fff 91.14%);
            }

            .connection-method-option:active {
                transform: translateY(0);
            }

            .connection-method-option:focus-visible,
            .connection-modal-close:focus-visible {
                outline: 3px solid rgba(154, 140, 255, .8);
                outline-offset: 3px;
            }

            .connection-modal-note {
                margin: 18px 0 0;
                color: #909bbc;
                font-size: 12px;
                line-height: 1.55;
                text-align: center;
            }

            .wallet-selection-panel {
                width: min(100%, 460px);
            }

            .buy-wallet-options {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 10px;
            }

            .buy-wallet-option {
                display: flex;
                min-width: 0;
                min-height: 58px;
                align-items: center;
                gap: 10px;
                padding: 10px 12px;
                border: 1px solid rgba(255, 255, 255, .08);
                border-radius: 12px;
                background: #293251;
                color: #f2f4ff;
                font: inherit;
                font-size: 13px;
                font-weight: 500;
                text-align: left;
                cursor: pointer;
                transition: border-color .18s ease, background .18s ease, transform .18s ease;
            }

            .buy-wallet-option:hover:not(:disabled) {
                transform: translateY(-1px);
                border-color: rgba(133, 114, 255, .7);
                background: #343e63;
            }

            .buy-wallet-option:disabled {
                cursor: wait;
                opacity: .65;
            }

            .buy-wallet-icon {
                width: 34px;
                height: 34px;
                flex: 0 0 34px;
                object-fit: contain;
                border-radius: 8px;
            }

            .wallet-back-button {
                display: block;
                margin: 16px auto 0;
                padding: 6px 10px;
                border: 0;
                background: transparent;
                color: #a4adcc;
                font: inherit;
                font-size: 13px;
                cursor: pointer;
            }

            .wallet-back-button:hover {
                color: #fff;
            }

            .wallet-back-button:focus-visible,
            .buy-wallet-option:focus-visible {
                outline: 3px solid rgba(154, 140, 255, .8);
                outline-offset: 3px;
            }

            @media (max-width: 480px) {
                .connection-modal-overlay {
                    padding: 16px;
                }

                .connection-modal-panel {
                    padding: 22px;
                    border-radius: 18px;
                }

                .buy-wallet-options {
                    grid-template-columns: 1fr;
                }
            }

            @media (prefers-reduced-motion: reduce) {
                .connection-method-option,
                .connection-modal-close,
                .buy-wallet-option {
                    transition: none;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

const buyButtonsOverride = new BuyButtonsOverride();
window.buyButtonsOverride = buyButtonsOverride;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => buyButtonsOverride.init(), { once: true });
} else {
    buyButtonsOverride.init();
}
