# Helping with ReconQA

**The most useful help is telling us where you got stuck,** also when it's a small thing or a word you don't know. [Open an issue](https://github.com/faisal-koradiya/reconqa/issues): what you typed,
what you expected, what happened. Please leave out passwords, customer data and names of internal systems. For a security problem, use the [private way](SECURITY.md) instead.

**A real bug that ReconQA missed** is worth the most: describe the screen and the bug on a public or made-up app, so that we can turn it into a test.

## Changing the code

You need Node 20 or later. There is nothing to install.

```
npm test         # unit tests
npm run check    # plugin structure, links and the sample files
```

- Open an issue before a bigger change, so that we agree on it first.
- Every fix comes with a test that fails without it.
- Skills talk about "the tracker" or "the app driver", never about one product. Product details belong in `plugins/reconqa/adapters/`.
- Every write to an outside tool is shown first and needs a yes.
- Use only public or made-up material: no texts, names, addresses or screenshots from an employer or customer.

How the parts fit together: [technical guide](docs/TECHNICAL.md).
