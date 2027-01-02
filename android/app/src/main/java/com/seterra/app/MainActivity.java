package com.seterra.app;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.JsResult;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.OutputStream;

// O jogo inteiro está dentro do APK (pasta assets) e abre sem internet.
public class MainActivity extends Activity {
    // Endereço que não existe na rede. O progresso fica preso a ele: nunca mudar.
    private static final String HOST = "app.peterra.invalid";
    private static final int ESCOLHER = 1, SALVAR = 2;
    private WebView tela;
    private ValueCallback<Uri[]> escolha;
    private String paraSalvar;

    @Override
    protected void onCreate(Bundle estado) {
        super.onCreate(estado);
        tela = new WebView(this);
        tela.setBackgroundColor(getResources().getColor(R.color.cor_marca));
        WebSettings s = tela.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        tela.addJavascriptInterface(new Object() {
            // A WebView não baixa arquivo gerado na página: o Android pergunta onde guardar.
            @JavascriptInterface
            public void manterTela(boolean ligada) {
                runOnUiThread(() -> {
                    if (ligada) getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                    else getWindow().clearFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                });
            }

            @JavascriptInterface
            public void salvar(String nome, String texto) {
                paraSalvar = texto;
                Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("application/json").putExtra(Intent.EXTRA_TITLE, nome);
                runOnUiThread(() -> abrir(i, SALVAR));
            }
        }, "PeTerraApp");
        tela.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest pedido) {
                Uri u = pedido.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                String caminho = u.getPath() == null || u.getPath().equals("/") ? "index.html" : u.getPath().substring(1);
                try {
                    return new WebResourceResponse(tipo(caminho), "utf-8", getAssets().open(caminho));
                } catch (IOException e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, new ByteArrayInputStream(new byte[0]));
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest pedido) {
                if (HOST.equals(pedido.getUrl().getHost())) return false;
                abrir(new Intent(Intent.ACTION_VIEW, pedido.getUrl()), 0);
                return true;
            }
        });
        tela.setWebChromeClient(new WebChromeClient() {
            // Caixas sem o título "A página em https://... diz".
            @Override
            public boolean onJsConfirm(WebView v, String url, String texto, JsResult r) {
                new AlertDialog.Builder(MainActivity.this).setMessage(texto)
                        .setPositiveButton(android.R.string.ok, (d, i) -> r.confirm())
                        .setNegativeButton(android.R.string.cancel, (d, i) -> r.cancel())
                        .setOnCancelListener(d -> r.cancel()).show();
                return true;
            }

            @Override
            public boolean onJsAlert(WebView v, String url, String texto, JsResult r) {
                new AlertDialog.Builder(MainActivity.this).setMessage(texto)
                        .setPositiveButton(android.R.string.ok, null)
                        .setOnDismissListener(d -> r.confirm()).show();
                return true;
            }

            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> retorno, FileChooserParams p) {
                if (escolha != null) escolha.onReceiveValue(null);
                escolha = retorno;
                abrir(new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), ESCOLHER);
                return true;
            }
        });
        setContentView(tela);
        if (estado == null || tela.restoreState(estado) == null) tela.loadUrl("https://" + HOST + "/");
    }

    private void abrir(Intent i, int pedido) {
        try {
            startActivityForResult(i, pedido);
        } catch (RuntimeException e) {
            Toast.makeText(this, e.getMessage(), Toast.LENGTH_LONG).show();
            if (pedido == ESCOLHER) onActivityResult(ESCOLHER, RESULT_CANCELED, null);
        }
    }

    @Override
    protected void onActivityResult(int pedido, int resultado, Intent dados) {
        Uri u = resultado == RESULT_OK && dados != null ? dados.getData() : null;
        if (pedido == ESCOLHER && escolha != null) {
            escolha.onReceiveValue(u == null ? null : new Uri[] { u });
            escolha = null;
        } else if (pedido == SALVAR && u != null && paraSalvar != null) {
            try (OutputStream saida = getContentResolver().openOutputStream(u)) {
                saida.write(paraSalvar.getBytes("UTF-8"));
            } catch (IOException e) {
                Toast.makeText(this, e.getMessage(), Toast.LENGTH_LONG).show();
            }
        }
    }

    private static String tipo(String caminho) {
        String fim = caminho.substring(caminho.lastIndexOf('.') + 1);
        switch (fim) {
            case "html": return "text/html";
            case "js": case "mjs": return "text/javascript";
            case "css": return "text/css";
            case "json": return "application/json";
            case "svg": return "image/svg+xml";
            case "png": return "image/png";
            case "webp": return "image/webp";
            case "jpg": return "image/jpeg";
            case "woff2": return "font/woff2";
            case "woff": return "font/woff";
            case "mp3": return "audio/mpeg";
            default: return "application/octet-stream";
        }
    }

    @Override
    public void onBackPressed() {
        if (tela.canGoBack()) tela.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onSaveInstanceState(Bundle estado) {
        super.onSaveInstanceState(estado);
        tela.saveState(estado);
    }

    @Override
    protected void onPause() {
        super.onPause();
        tela.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        tela.onResume();
    }
}
