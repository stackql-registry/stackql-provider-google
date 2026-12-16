--- 
title: compilation_results_long_running
hide_title: false
hide_table_of_contents: false
keywords:
  - compilation_results_long_running
  - dataform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the compilation_results_long_running resource in the google dataform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>compilation_results_long_running</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="compilation_results_long_running" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataform.compilation_results_long_running" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#create_long_running"><CopyableCode code="create_long_running" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a new CompilationResult in a given project and location asynchronously.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-repositories_id">
    <td><CopyableCode code="repositories_id" /></td>
    <td><code>string</code></td>
    <td> (wire: repositoriesId)</td>
</tr>
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="create_long_running"
    values={[
        { label: 'create_long_running', value: 'create_long_running' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create_long_running">

Creates a new CompilationResult in a given project and location asynchronously.

```sql
INSERT INTO google.dataform.compilation_results_long_running (
data__codeCompilationConfig,
data__gitCommitish,
data__releaseConfig,
data__workspace,
locations_id,
repositories_id,
projectsId
)
SELECT 
'{{ codeCompilationConfig }}',
'{{ gitCommitish }}',
'{{ releaseConfig }}',
'{{ workspace }}',
'{{ locations_id }}',
'{{ repositories_id }}',
'{{ projectsId }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: compilation_results_long_running
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the compilation_results_long_running resource.
    - name: repositories_id
      value: "{{ repositories_id }}"
      description: Required parameter for the compilation_results_long_running resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the compilation_results_long_running resource.
    - name: codeCompilationConfig
      description: |
        Immutable. If set, fields of \`code_compilation_config\` override the default compilation settings that are specified in dataform.json.
      value:
        assertionSchema: "{{ assertionSchema }}"
        builtinAssertionNamePrefix: "{{ builtinAssertionNamePrefix }}"
        databaseSuffix: "{{ databaseSuffix }}"
        defaultDatabase: "{{ defaultDatabase }}"
        defaultLocation: "{{ defaultLocation }}"
        defaultNotebookRuntimeOptions:
          aiPlatformNotebookRuntimeTemplate: "{{ aiPlatformNotebookRuntimeTemplate }}"
          gcsOutputBucket: "{{ gcsOutputBucket }}"
          gcsRepositorySnapshotDestination:
            repositorySnapshotUri: "{{ repositorySnapshotUri }}"
        defaultSchema: "{{ defaultSchema }}"
        pipelineConfig:
          path: "{{ path }}"
          pipelineType: "{{ pipelineType }}"
        schemaSuffix: "{{ schemaSuffix }}"
        tablePrefix: "{{ tablePrefix }}"
        vars: "{{ vars }}"
    - name: gitCommitish
      value: "{{ gitCommitish }}"
      description: |
        Immutable. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: \`12ade345\` - a tag: \`tag1\` - a branch name: \`branch1\`
    - name: releaseConfig
      value: "{{ releaseConfig }}"
      description: |
        Immutable. The name of the release config to compile. Must be in the format \`projects/*/locations/*/repositories/*/releaseConfigs/*\`.
    - name: workspace
      value: "{{ workspace }}"
      description: |
        Immutable. The name of the workspace to compile. Must be in the format \`projects/*/locations/*/repositories/*/workspaces/*\`.
`}</CodeBlock>

</TabItem>
</Tabs>
