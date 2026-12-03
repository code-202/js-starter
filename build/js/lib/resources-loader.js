"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const loader_1 = require("./loader");
// Tailwind classes of the progress bar (the background color is added per state)
const PROGRESS_BAR_CLASSES = 'h-full flex flex-col justify-center items-center overflow-hidden whitespace-nowrap text-center text-xs text-white transition-[width] duration-200';
class ResourcesLoader {
    _loader;
    _element;
    _contentElement;
    _progressBarElement;
    _elementInDom = false;
    _errorShown = false;
    errorMessage = null;
    constructor(contentId) {
        this._loader = new loader_1.MultiResourceLoader();
        if (contentId) {
            this._contentElement = document.getElementById(contentId);
        }
        this._loader.onUpdate((l) => {
            this.show();
            if (l.status === 'done') {
                this.done();
                return;
            }
            else if (l.status === 'error') {
                this.error();
                return;
            }
            this._progressBarElement.setAttribute('style', `width: ${l.progress}%`);
        });
        this._element = document.createElement('div');
        this._element.className = 'resources-loader-layout';
        const box = document.createElement('div');
        box.className = 'resources-loader-box';
        const indicator = document.createElement('div');
        indicator.className = 'resources-loader-indicator';
        const progress = document.createElement('div');
        progress.className = 'resources-loader-progress';
        this._progressBarElement = document.createElement('div');
        this._progressBarElement.className = PROGRESS_BAR_CLASSES + ' bg-primary';
        this._progressBarElement.setAttribute('style', 'width: 0%');
        progress.appendChild(this._progressBarElement);
        indicator.appendChild(progress);
        box.appendChild(indicator);
        this._element.appendChild(box);
    }
    addResources(resources) {
        for (const key in resources) {
            const resource = resources[key];
            if (/\.js$/.test(resource)) {
                this._loader.addResourceLoader(key, new loader_1.JSLoader(resource, false, false));
            }
            else if (/\.css$/.test(resource)) {
                this._loader.addResourceLoader(key, new loader_1.CSSLoader(resource, false, false));
            }
            else {
                this._loader.addResourceLoader(key, new loader_1.SimpleResourceLoader(resource, false, false));
            }
        }
        this._loader.load();
    }
    show() {
        if (this._elementInDom) {
            return;
        }
        if (this._contentElement) {
            this._contentElement.setAttribute('style', 'display: none');
        }
        document.body.appendChild(this._element);
        this._elementInDom = true;
    }
    hide() {
        if (!this._elementInDom) {
            return;
        }
        if (this._contentElement) {
            this._contentElement.removeAttribute('style');
        }
        document.body.removeChild(this._element);
        this._elementInDom = false;
    }
    done() {
        this._loader.append();
        this.hide();
    }
    error() {
        if (this._errorShown) {
            return;
        }
        this._progressBarElement.setAttribute('style', 'width: 100%');
        this._progressBarElement.className = PROGRESS_BAR_CLASSES + ' bg-danger';
        if (this.errorMessage) {
            this._element.className = this._element.className + ' error';
            this._progressBarElement.appendChild(document.createTextNode(this.errorMessage));
        }
        this._errorShown = true;
    }
}
exports.default = ResourcesLoader;
//# sourceMappingURL=resources-loader.js.map