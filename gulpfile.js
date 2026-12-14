const { src, dest, series, parallel, watch } = require('gulp');
const { mkdir, lstat, readdir, rm } = require('node:fs/promises');
const include = require('gulp-file-include');
const sass = require('gulp-sass')(require('sass'));
const cleanCSS = require('gulp-clean-css');
const concat = require('gulp-concat');
const terser = require('gulp-terser');
const svgmin = require('gulp-svgmin');
const browser = require('browser-sync').create();

const app = 'src/app/';

// У Windows відкрита папка dist може бути заблокована для видалення.
async function clean() {
    await mkdir('dist', { recursive: true });
    const folder = await lstat('dist');
    if (!folder.isDirectory()) {
        throw new Error('Для збірки потрібна звичайна папка dist.');
    }

    const names = await readdir('dist');
    for (const name of names) {
        await rm('dist/' + name, {
            recursive: true,
            force: true,
            maxRetries: 3,
            retryDelay: 150
        });
    }
}

function html() {
    return src(app + 'index.html')
        .pipe(include({ prefix: '@@', basepath: '@file' }))
        .pipe(dest('dist'));
}

function styles() {
    return src(app + 'scss/main.scss')
        .pipe(sass())
        .pipe(cleanCSS())
        .pipe(concat('index.min.css'))
        .pipe(dest('dist/css'));
}

function scripts() {
    return src([app + 'js/profile.js', app + 'js/main.js'])
        .pipe(concat('index.min.js', { newLine: ';\n' }))
        .pipe(terser())
        .pipe(dest('dist/js'));
}

// Усі ілюстрації проєкту векторні.
function images() {
    return src(app + 'imgs/**/*.svg')
        .pipe(svgmin())
        .pipe(dest('dist/imgs'));
}

function bootstrapCSS() {
    return src('node_modules/bootstrap/dist/css/bootstrap.min.css')
        .pipe(dest('dist/css'));
}

function bootstrapJS() {
    return src('node_modules/bootstrap/dist/js/bootstrap.bundle.min.js')
        .pipe(dest('dist/js'));
}

function fonts() {
    const dir = 'node_modules/@fontsource-variable/raleway/';
    return src([dir + 'files/raleway-latin-wght-*.woff2', dir + 'LICENSE'],
        { encoding: false })
        .pipe(dest('dist/fonts'));
}

function data() {
    return src(app + 'data.json').pipe(dest('dist'));
}

const build = series(clean, parallel(html, styles, scripts, images, data, fonts, bootstrapCSS, bootstrapJS));

function reload(done) {
    browser.reload();
    done();
}

function serve(done) {
    browser.init({ server: 'dist', open: false, notify: false, ui: false }, done);
}

function observe() {
    watch(app + 'data.json', series(data, reload));
    watch(app + '**/*.html', series(html, reload));
    watch(app + 'scss/**/*.scss', series(styles, reload));
    watch(app + 'js/**/*.js', series(scripts, reload));
    watch(app + 'imgs/**/*.svg', series(images, reload));
}

exports.html = html;
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.bootstrapCSS = bootstrapCSS;
exports.bootstrapJS = bootstrapJS;
exports.fonts = fonts;
exports.data = data;
exports.build = build;
exports.default = series(build, serve, observe);
