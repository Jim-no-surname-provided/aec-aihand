
> Open this page at [https://jim-no-surname-provided.github.io/aec-aihand/](https://jim-no-surname-provided.github.io/aec-aihand/)

## Use as Extension

This repository can be added as an **extension** in MakeCode.

* open [https://makecode.microbit.org/](https://makecode.microbit.org/)
* click on **New Project**
* click on **Extensions** under the gearwheel menu
* search for **https://github.com/jim-no-surname-provided/aec-aihand** and import

## Try the blocks

- Open **AI Hand** to find **Open**, **Close**, and **Face**.
- Inside **AI Hand**, open **Advanced** to set how far a finger opens. Use 0 for closed and 100 for open.

In **AI Hand → Learning**, run **Prepare to teach colors**. On WonderCam, use **Learn** to save red in slot 1, green in slot 2, and blue in slot 3. Then use **Is color probably** inside an `if` block to sort the balls.

The StartbitV2 controller initializes automatically when the program starts.

## Preview locally

With the PXT CLI and the micro:bit target installed, run this from the repository root:

```powershell
pxt serve --just --no-serial --local-repo "jim-no-surname-provided/aec-aihand=."
```

Open the localhost URL printed in the terminal. In a MakeCode project, open **Extensions** and paste `https://github.com/jim-no-surname-provided/aec-aihand` to add AI Hand from your local checkout. Refresh the editor after saving changes to the extension.

## Edit this project

To edit this repository in MakeCode.

* open [https://makecode.microbit.org/](https://makecode.microbit.org/)
* click on **Import** then click on **Import URL**
* paste **https://github.com/jim-no-surname-provided/aec-aihand** and click import

#### Metadata (used for search, rendering)

* for PXT/microbit
<script src="https://makecode.com/gh-pages-embed.js"></script><script>makeCodeRender("{{ site.makecode.home_url }}", "{{ site.github.owner_name }}/{{ site.github.repository_name }}");</script>
