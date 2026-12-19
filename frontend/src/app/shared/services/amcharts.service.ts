import { Service } from '@angular/core';

interface AmChartsModules {
    core: typeof import('@amcharts/amcharts4/core');
    charts: typeof import('@amcharts/amcharts4/charts');
}

@Service()
export class AmChartsService {
    private modules?: Promise<AmChartsModules>;

    /** Downloads amCharts on first use, applies the app themes once and reuses the result afterwards. */
    load(): Promise<AmChartsModules> {
        this.modules ??= Promise.all([
            import('@amcharts/amcharts4/core'),
            import('@amcharts/amcharts4/charts'),
            import('@amcharts/amcharts4/themes/animated'),
            import('@amcharts/amcharts4/themes/dataviz'),
        ]).then(([core, charts, animated, dataviz]) => {
            core.useTheme(dataviz.default);
            core.useTheme(animated.default);
            return { core, charts };
        }).catch((error: unknown) => {
            this.modules = undefined;
            throw error;
        });
        return this.modules;
    }
}
