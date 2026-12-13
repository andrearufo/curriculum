var paths = {
    styles: {
        src: 'scss/**/*.scss',
        dest: 'css'
    },
};

let gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
let rename = require('gulp-rename');
let postcss = require('gulp-postcss');
let autoprefixer = require('autoprefixer');
let cssnano = require('cssnano');
let browserSync = require('browser-sync').create();

function styles(done) {
    return (
        gulp
            .src(paths.styles.src, { sourcemaps: true })

            .pipe(sass({
                outputStyle: 'expanded'
            }).on('error', sass.logError))
            .pipe(postcss([autoprefixer()]))
            .pipe(gulp.dest(paths.styles.dest))

            .pipe(sass({
                outputStyle: 'compressed'
            }).on('error', sass.logError))
            .pipe(postcss([autoprefixer(), cssnano()]))
            .pipe(rename({ suffix: '.min' }))

            .pipe(gulp.dest(paths.styles.dest, { sourcemaps: '.' }))

            .pipe(browserSync.stream())
    );
	done();
}
exports.styles = styles;

function serve(){
    browserSync.init({
        server: true
    });

    watch();
    gulp.watch('*.html').on('change', browserSync.reload);
}
exports.serve = serve;

function watch(){
    gulp.watch(paths.styles.src, gulp.series('styles'));
}
exports.watch = watch;

// exports.build = gulp.parallel(styles, favicon, injectFaviconMarkups);

function start(){
    serve();
}
exports.default = start;
