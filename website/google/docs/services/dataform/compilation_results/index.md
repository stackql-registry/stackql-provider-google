--- 
title: compilation_results
hide_title: false
hide_table_of_contents: false
keywords:
  - compilation_results
  - dataform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the compilation_results resource in the google dataform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>compilation_results</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="compilation_results" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataform.compilation_results" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The compilation result's name.</td>
</tr>
<tr>
    <td><CopyableCode code="codeCompilationConfig" /></td>
    <td><code>object</code></td>
    <td>Immutable. If set, fields of `code_compilation_config` override the default compilation settings that are specified in dataform.json. (id: CodeCompilationConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="compilationErrors" /></td>
    <td><code>array</code></td>
    <td>Output only. Errors encountered during project compilation.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp of when the compilation result was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataEncryptionState" /></td>
    <td><code>object</code></td>
    <td>Output only. Only set if the repository has a KMS Key. (id: DataEncryptionState)</td>
</tr>
<tr>
    <td><CopyableCode code="dataformCoreVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. The version of `@dataform/core` that was used for compilation.</td>
</tr>
<tr>
    <td><CopyableCode code="gcsRepositorySnapshotMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata about the repository snapshot used by scheduled notebooks. (id: GcsRepositorySnapshotMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="gitCommitish" /></td>
    <td><code>string</code></td>
    <td>Immutable. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: `12ade345` - a tag: `tag1` - a branch name: `branch1`</td>
</tr>
<tr>
    <td><CopyableCode code="internalMetadata" /></td>
    <td><code>string</code></td>
    <td>Output only. All the metadata information that is used internally to serve the resource. For example: timestamps, flags, status fields, etc. The format of this field is a JSON string.</td>
</tr>
<tr>
    <td><CopyableCode code="privateResourceMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata indicating whether this resource is user-scoped. `CompilationResult` resource is `user_scoped` only if it is sourced from a workspace. (id: PrivateResourceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="releaseConfig" /></td>
    <td><code>string</code></td>
    <td>Immutable. The name of the release config to compile. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="resolvedGitCommitSha" /></td>
    <td><code>string</code></td>
    <td>Output only. The fully resolved Git commit SHA of the code that was compiled. Not set for compilation results whose source is a workspace.</td>
</tr>
<tr>
    <td><CopyableCode code="workspace" /></td>
    <td><code>string</code></td>
    <td>Immutable. The name of the workspace to compile. Must be in the format `projects/*/locations/*/repositories/*/workspaces/*`.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The compilation result's name.</td>
</tr>
<tr>
    <td><CopyableCode code="codeCompilationConfig" /></td>
    <td><code>object</code></td>
    <td>Immutable. If set, fields of `code_compilation_config` override the default compilation settings that are specified in dataform.json. (id: CodeCompilationConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="compilationErrors" /></td>
    <td><code>array</code></td>
    <td>Output only. Errors encountered during project compilation.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp of when the compilation result was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataEncryptionState" /></td>
    <td><code>object</code></td>
    <td>Output only. Only set if the repository has a KMS Key. (id: DataEncryptionState)</td>
</tr>
<tr>
    <td><CopyableCode code="dataformCoreVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. The version of `@dataform/core` that was used for compilation.</td>
</tr>
<tr>
    <td><CopyableCode code="gcsRepositorySnapshotMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata about the repository snapshot used by scheduled notebooks. (id: GcsRepositorySnapshotMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="gitCommitish" /></td>
    <td><code>string</code></td>
    <td>Immutable. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: `12ade345` - a tag: `tag1` - a branch name: `branch1`</td>
</tr>
<tr>
    <td><CopyableCode code="internalMetadata" /></td>
    <td><code>string</code></td>
    <td>Output only. All the metadata information that is used internally to serve the resource. For example: timestamps, flags, status fields, etc. The format of this field is a JSON string.</td>
</tr>
<tr>
    <td><CopyableCode code="privateResourceMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata indicating whether this resource is user-scoped. `CompilationResult` resource is `user_scoped` only if it is sourced from a workspace. (id: PrivateResourceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="releaseConfig" /></td>
    <td><code>string</code></td>
    <td>Immutable. The name of the release config to compile. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="resolvedGitCommitSha" /></td>
    <td><code>string</code></td>
    <td>Output only. The fully resolved Git commit SHA of the code that was compiled. Not set for compilation results whose source is a workspace.</td>
</tr>
<tr>
    <td><CopyableCode code="workspace" /></td>
    <td><code>string</code></td>
    <td>Immutable. The name of the workspace to compile. Must be in the format `projects/*/locations/*/repositories/*/workspaces/*`.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-compilation_results_id"><code>compilation_results_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Fetches a single CompilationResult.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists CompilationResults in a given Repository.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a new CompilationResult in a given project and location.</td>
</tr>
<tr>
    <td><a href="#query"><CopyableCode code="query" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-repositoriesId"><code>repositoriesId</code></a>, <a href="#parameter-compilationResultsId"><code>compilationResultsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a></td>
    <td>Returns CompilationResultActions in a given CompilationResult.</td>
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
<tr id="parameter-compilationResultsId">
    <td><CopyableCode code="compilationResultsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-compilation_results_id">
    <td><CopyableCode code="compilation_results_id" /></td>
    <td><code>string</code></td>
    <td> (wire: compilationResultsId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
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
<tr id="parameter-repositoriesId">
    <td><CopyableCode code="repositoriesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-repositories_id">
    <td><CopyableCode code="repositories_id" /></td>
    <td><code>string</code></td>
    <td> (wire: repositoriesId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-pageSize">
    <td><CopyableCode code="pageSize" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-pageToken">
    <td><CopyableCode code="pageToken" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Fetches a single CompilationResult.

```sql
SELECT
name,
codeCompilationConfig,
compilationErrors,
createTime,
dataEncryptionState,
dataformCoreVersion,
gcsRepositorySnapshotMetadata,
gitCommitish,
internalMetadata,
privateResourceMetadata,
releaseConfig,
resolvedGitCommitSha,
workspace
FROM google.dataform.compilation_results
WHERE locations_id = '{{ locations_id }}' -- required
AND repositories_id = '{{ repositories_id }}' -- required
AND compilation_results_id = '{{ compilation_results_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists CompilationResults in a given Repository.

```sql
SELECT
name,
codeCompilationConfig,
compilationErrors,
createTime,
dataEncryptionState,
dataformCoreVersion,
gcsRepositorySnapshotMetadata,
gitCommitish,
internalMetadata,
privateResourceMetadata,
releaseConfig,
resolvedGitCommitSha,
workspace
FROM google.dataform.compilation_results
WHERE locations_id = '{{ locations_id }}' -- required
AND repositories_id = '{{ repositories_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new CompilationResult in a given project and location.

```sql
INSERT INTO google.dataform.compilation_results (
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
codeCompilationConfig,
compilationErrors,
createTime,
dataEncryptionState,
dataformCoreVersion,
gcsRepositorySnapshotMetadata,
gitCommitish,
internalMetadata,
privateResourceMetadata,
releaseConfig,
resolvedGitCommitSha,
workspace
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: compilation_results
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the compilation_results resource.
    - name: repositories_id
      value: "{{ repositories_id }}"
      description: Required parameter for the compilation_results resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the compilation_results resource.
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


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="query"
    values={[
        { label: 'query', value: 'query' }
    ]}
>
<TabItem value="query">

Returns CompilationResultActions in a given CompilationResult.

```sql
EXEC google.dataform.compilation_results.query 
@locationsId='{{ locationsId }}' --required, 
@repositoriesId='{{ repositoriesId }}' --required, 
@compilationResultsId='{{ compilationResultsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@filter='{{ filter }}', 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}'
;
```
</TabItem>
</Tabs>
