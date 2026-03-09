/**
 * MathJax Configuration for StrataRouter Documentation
 * Enables beautiful mathematical notation in documentation
 */

window.MathJax = {
    tex: {
        inlineMath: [["\\(", "\\)"]],
        displayMath: [["\\[", "\\]"]],
        processEscapes: true,
        processEnvironments: true,
        packages: {
            '[+]': ['boldsymbol']
        }
    },
    svg: {
        fontCache: 'global'
    },
    options: {
        ignoreHtmlClass: ".*|",
        processHtmlClass: "arithmatex"
    },
    startup: {
        ready: () => {
            MathJax.startup.defaultReady();
            console.log('✓ MathJax loaded successfully');
        }
    }
};

document$.subscribe(() => {
    if (typeof MathJax !== 'undefined') {
        MathJax.typesetPromise();
    }
});
