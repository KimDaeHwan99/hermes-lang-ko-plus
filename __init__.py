"""hermes-lang-ko-plus: Korean language pack for Hermes Desktop.

The agent half is text only. ``provides_locales`` in ``plugin.yaml`` makes the
plugin loader register ``locales/`` before this module is imported, so
``register`` has nothing to do. The module exists because the "Install from
Git" check of Hermes 0.22.5 and earlier expects it beside ``plugin.yaml``.
"""


def register(ctx):  # noqa: ARG001 - ctx is unused on purpose
    """No-op: the loader registers locales/ from the manifest."""
    return None
